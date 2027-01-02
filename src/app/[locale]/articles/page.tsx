import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { ArticleCard } from '@/components/article/article-card';
import { SubscribeBlock } from '@/components/site/subscribe-block';
import { listPublishedArticles } from '@/lib/articles';
import { Link } from '@/lib/i18n/routing';
import { TOPICS, topicFor, isSeriesPart, SERIES } from '@/lib/reading-paths';
import { cn } from '@/lib/utils';
import type { Locale } from '@/lib/supabase/types';

export const revalidate = 60;

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'articles' });
  return { title: t('title'), description: t('subtitle') };
}

const byNewest = (a: { published_at: string | null }, b: { published_at: string | null }) =>
  (b.published_at ? Date.parse(b.published_at) : 0) -
  (a.published_at ? Date.parse(a.published_at) : 0);

export default async function ArticlesPage({
  params,
  searchParams
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const { locale } = await params;
  const { tab } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations('articles');
  const loc = locale as Locale;
  const all = [...(await listPublishedArticles(loc))].sort(byNewest);

  const series = SERIES[0];
  const seriesSlugs: string[] = series.parts.map((p) => p[loc]);
  const seriesArticles = seriesSlugs
    .map((s) => all.find((a) => a.slug === s))
    .filter((a): a is (typeof all)[number] => Boolean(a));

  const tabs = [
    { slug: 'latest', label: t('tabLatest'), items: all },
    ...TOPICS.map((topic) => ({
      slug: topic.slug,
      label: loc === 'vi' ? topic.name_vi : topic.name_en,
      items: all.filter((a) => !isSeriesPart(a.slug) && topicFor(a) === topic.slug)
    })),
    { slug: 'adlc', label: t('tabSeries'), items: seriesArticles }
  ].filter((x) => x.items.length > 0);

  // Old links used category slugs as tabs; they fall back to "latest".
  const active = tabs.find((x) => x.slug === tab) ?? tabs[0];

  return (
    <>
      <header className="mx-auto max-w-[1200px] px-6 pb-8 pt-16 lg:px-10 lg:pt-24">
        <h1 className="text-4xl font-semibold tracking-tight text-text-1 md:text-5xl">
          {t('title')}
        </h1>
        <p className="mt-3 max-w-[640px] text-lg text-text-2">{t('subtitle')}</p>
      </header>

      <nav aria-label={t('title')} className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="flex flex-wrap gap-2">
          {tabs.map((x) => {
            const isActive = x.slug === active?.slug;
            return (
              <Link
                key={x.slug}
                href={x.slug === 'latest' ? '/articles' : `/articles?tab=${x.slug}`}
                scroll={false}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium transition-colors',
                  isActive
                    ? 'border-accent-500 bg-accent-500 text-white'
                    : 'border-border-hi text-text-2 hover:border-accent-500 hover:text-text-1'
                )}
              >
                {x.label}
                <span className={cn('ml-2 text-xs', isActive ? 'text-white/80' : 'text-text-3')}>
                  {x.items.length}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      <section className="mx-auto max-w-[1200px] px-6 pb-20 pt-8 lg:px-10">
        {!active || active.items.length === 0 ? (
          <p className="text-sm text-text-3">{t('tabEmpty')}</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {active.items.map((a) => (
              <ArticleCard key={a.id} article={a} locale={loc} />
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pb-24 lg:px-10">
        <SubscribeBlock />
      </section>
    </>
  );
}
