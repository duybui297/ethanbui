import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Link } from '@/lib/i18n/routing';
import { Badge } from '@/components/ui/badge';
import { ArticleToc } from '@/components/article/toc';
import { MarkdownBody } from '@/components/article/markdown-body';
import { ArticleCard } from '@/components/article/article-card';
import { SubscribeBlock } from '@/components/site/subscribe-block';
import { CommentSection } from '@/components/article/comment-section';
import { ShareBar } from '@/components/article/share-bar';
import { SetAlternateLinks } from '@/components/site/alternate-link-context';
import { getArticleBySlug, getTranslationSlugForArticle, listPublishedArticles } from '@/lib/articles';
import { ReadingProgress } from '@/components/article/reading-progress';
import { ArticlePoll } from '@/components/article/article-poll';
import { seriesFor, topicFor } from '@/lib/reading-paths';
import { formatDate, absoluteUrl } from '@/lib/utils';
import type { Locale } from '@/lib/supabase/types';
import { locales } from '@/lib/i18n/config';

export const revalidate = 60;

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = await getArticleBySlug(locale as Locale, slug);
  if (!article) return {};
  return {
    title: article.meta_title ?? article.title,
    description: article.meta_description ?? article.excerpt ?? undefined,
    alternates: {
      canonical: article.canonical_url ?? absoluteUrl(`/${locale}/articles/${article.slug}`)
    },
    openGraph: {
      title: article.title,
      description: article.excerpt ?? undefined,
      type: 'article',
      publishedTime: article.published_at ?? undefined,
      images: [
        article.og_image_url ??
          `/api/og?slug=${encodeURIComponent(article.slug)}&title=${encodeURIComponent(
            article.title
          )}`
      ]
    }
  };
}

export default async function ArticlePage({
  params
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const article = await getArticleBySlug(locale as Locale, slug);
  if (!article) notFound();

  // Fetch related articles and the per-locale alternate links in parallel.
  // They all depend only on `article`, so there's no reason to await them
  // sequentially — doing so was a big part of the navigation lag.
  const otherLocales = locales.filter((l) => l !== locale);
  const [allArticles, translatedSlugs] = await Promise.all([
    listPublishedArticles(locale as Locale),
    Promise.all(
      otherLocales.map((l) => getTranslationSlugForArticle(article, l as Locale))
    )
  ]);

  // Series position (if this post is part of one) and related posts:
  // same reader topic first, newest first, then fill with the newest posts.
  const loc = locale as Locale;
  const series = seriesFor(article.slug, loc);
  const bySlug = new Map(allArticles.map((a) => [a.slug, a]));
  const prevPart = series && series.index > 0 ? bySlug.get(series.slugs[series.index - 1]) : undefined;
  const nextPart =
    series && series.index < series.total - 1 ? bySlug.get(series.slugs[series.index + 1]) : undefined;
  const self = bySlug.get(article.slug);
  const myTopic = self ? topicFor(self) : null;
  const newest = [...allArticles]
    .filter((a) => a.slug !== article.slug && a.slug !== nextPart?.slug)
    .sort(
      (a, b) =>
        (b.published_at ? Date.parse(b.published_at) : 0) -
        (a.published_at ? Date.parse(a.published_at) : 0)
    );
  const related = [
    ...newest.filter((a) => topicFor(a) === myTopic),
    ...newest.filter((a) => topicFor(a) !== myTopic)
  ].slice(0, 3);

  // Build alternate locale links for the LangSwitcher
  const alternateLinks: Partial<Record<string, string>> = {
    [locale]: `/articles/${slug}`
  };
  otherLocales.forEach((l, i) => {
    const translatedSlug = translatedSlugs[i];
    alternateLinks[l] = translatedSlug ? `/articles/${translatedSlug}` : '/articles';
  });

  return (
    <>
      <SetAlternateLinks links={alternateLinks} />
      <ReadingProgress slug={article.slug} locale={locale} />
      <article className="mx-auto max-w-[1200px] px-6 pb-24 pt-12 lg:px-10 lg:pt-20">
      <header className="mx-auto max-w-[820px]">
        <div className="mb-4 flex items-center gap-3 text-xs text-text-3">
          {article.published_at && (
            <span>{formatDate(article.published_at, locale as Locale)}</span>
          )}
          {article.reading_time && (
            <>
              <span>·</span>
              <span>{t('articles.minRead', { minutes: article.reading_time })}</span>
            </>
          )}
        </div>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-text-1 md:text-5xl">
          {article.title}
        </h1>
        {article.excerpt && (
          <p className="mt-5 text-xl leading-relaxed text-text-2">{article.excerpt}</p>
        )}
        <div className="mt-6 flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/avatar-480.jpg" alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
          <p className="text-sm text-text-2">
            <Link href="/about" className="font-medium text-text-1 hover:text-accent-500">
              {t('site.ownerName')}
            </Link>
          </p>
        </div>
        {series && (
          <div className="mt-6 rounded-[var(--radius-md)] border border-border bg-bg-subtle p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-500">
              {t('article.seriesLabel', { n: series.index + 1, total: series.total })}
            </p>
            <p className="mt-1 text-sm font-medium text-text-1">{series.name}</p>
            <div className="mt-3 flex gap-1.5" aria-hidden="true">
              {series.slugs.map((sl, i) => (
                <span
                  key={sl}
                  className={i <= series.index ? 'h-1.5 flex-1 rounded-full bg-accent-500' : 'h-1.5 flex-1 rounded-full bg-border'}
                />
              ))}
            </div>
          </div>
        )}
      </header>

      {article.og_image_url && (
        <div className="mx-auto mt-8 max-w-[820px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.og_image_url}
            alt={article.title}
            className="aspect-[2/1] w-full rounded-[var(--radius-lg)] border border-border object-cover md:aspect-[21/9]"
          />
        </div>
      )}

      <div className="mt-12 grid gap-10 lg:grid-cols-[240px_minmax(0,680px)] lg:gap-16">
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-8">
            <ArticleToc source={article.body_md} title={t('article.tocTitle')} />
            <ShareBar
              title={article.title}
              url={`/${locale}/articles/${article.slug}`}
              variant="sidebar"
            />
          </div>
        </aside>

        <div className="min-w-0">
          <div id="article-body">
            <MarkdownBody source={article.body_md} />
          </div>

          {/* Share bar — inline for mobile, hidden on desktop (shown in sidebar) */}
          <div className="lg:hidden">
            <ShareBar
              title={article.title}
              url={`/${locale}/articles/${article.slug}`}
              variant="inline"
            />
          </div>

          {nextPart && (
            <Link
              href={`/articles/${nextPart.slug}`}
              className="mt-12 block rounded-[var(--radius-lg)] border border-accent-500 bg-accent-50 p-6 transition-colors hover:bg-accent-500/10"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-accent-500">
                {t('article.seriesNext')} · {series!.index + 2}/{series!.total}
              </span>
              <span className="mt-2 block text-xl font-semibold leading-snug text-text-1">{nextPart.title}</span>
            </Link>
          )}
          {prevPart && (
            <p className="mt-3 text-sm">
              <Link href={`/articles/${prevPart.slug}`} className="text-text-2 hover:text-accent-500">
                ← {t('article.seriesPrev')}: {prevPart.title}
              </Link>
            </p>
          )}

          <ArticlePoll slug={article.slug} locale={locale} />

          {related.length > 0 && (
            <section className="mt-12">
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-text-3">
                {t('article.relatedTitle')}
              </h2>
              <div className="flex flex-col gap-4">
                {related.map((a) => (
                  <ArticleCard key={a.id} article={a} locale={loc} />
                ))}
              </div>
            </section>
          )}

          <div className="mt-12 flex items-start gap-4 rounded-[var(--radius-lg)] border border-border p-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/avatar-480.jpg" alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-full object-cover" />
            <div>
              <p className="font-semibold text-text-1">{t('article.authorName')}</p>
              <p className="mt-1 text-sm leading-relaxed text-text-2">{t('article.authorBio')}</p>
            </div>
          </div>

          <div className="mt-6">
            <SubscribeBlock variant="card" />
          </div>

          <CommentSection articleId={article.id} />
        </div>
      </div>

      <p className="mt-16 text-center">
        <Link
          href="/articles"
          className="text-sm font-medium text-accent-500 hover:underline"
        >
          ← {t('articles.title')}
        </Link>
      </p>
    </article>
    </>
  );
}
