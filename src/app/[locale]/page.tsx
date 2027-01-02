import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/lib/i18n/routing';
import { Button } from '@/components/ui/button';
import { ArticleCard } from '@/components/article/article-card';
import { SubscribeBlock } from '@/components/site/subscribe-block';
import { listPublishedArticles } from '@/lib/articles';
import { formatDate } from '@/lib/utils';
import type { Locale } from '@/lib/supabase/types';

export const revalidate = 60;

const byNewest = (a: { published_at: string | null }, b: { published_at: string | null }) =>
  (b.published_at ? Date.parse(b.published_at) : 0) -
  (a.published_at ? Date.parse(a.published_at) : 0);

export default async function HomePage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('home');
  const tp = await getTranslations('paths');
  const ta = await getTranslations('articles');

  const all = await listPublishedArticles(locale as Locale);
  const latest = [...all].sort(byNewest).slice(0, 5);
  const [featured, ...rest] = latest;

  const paths = [
    { slug: 'student', who: tp('studentWho'), title: tp('studentTitle') },
    { slug: 'dev', who: tp('devWho'), title: tp('devTitle') },
    { slug: 'manager', who: tp('managerWho'), title: tp('managerTitle') }
  ];

  const featuredCover = featured
    ? featured.og_image_url ??
      `/api/og?slug=${encodeURIComponent(featured.slug)}&title=${encodeURIComponent(featured.title)}`
    : null;

  return (
    <>
      {/* Hero */}
      <section className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 pb-16 pt-14 md:flex-row md:items-center md:gap-14 lg:px-10 lg:pb-24 lg:pt-24">
        <div className="min-w-0 flex-1">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent-500">
            {t('heroEyebrow')}
          </p>
          <h1 className="max-w-[760px] text-balance text-4xl font-semibold leading-tight tracking-tight text-text-1 md:text-5xl lg:text-6xl">
            {t('heroTitle')}
          </h1>
          <p className="mt-6 max-w-[600px] text-lg leading-relaxed text-text-2">
            {t('heroBody')}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/start">{t('ctaPrimary')}</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/articles">{t('ctaSecondary')}</Link>
            </Button>
          </div>
        </div>
        <figure className="flex shrink-0 items-center gap-4 md:w-[280px] md:flex-col md:items-start">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/avatar-480.jpg"
            alt="Ethan (Duy) Bui"
            width={480}
            height={480}
            className="h-20 w-20 rounded-full border-2 border-accent-500 object-cover md:h-[240px] md:w-[240px]"
          />
          <figcaption className="text-sm leading-relaxed text-text-2">{t('heroCaption')}</figcaption>
        </figure>
      </section>

      {/* Reading paths */}
      <section className="border-y border-border bg-bg-subtle">
        <div className="mx-auto max-w-[1200px] px-6 py-14 lg:px-10 lg:py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-text-1">{t('pathsTitle')}</h2>
          <p className="mt-2 text-text-2">{t('pathsBody')}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {paths.map((p) => (
              <Link
                key={p.slug}
                href={`/start#${p.slug}`}
                className="group flex flex-col gap-3 rounded-[var(--radius-lg)] border border-border bg-surface p-6 transition-colors hover:border-accent-500"
              >
                <span className="text-sm text-text-3">{p.who}</span>
                <span className="text-lg font-semibold leading-snug text-text-1">{p.title}</span>
                <span className="mt-auto text-sm font-medium text-accent-500">{t('pathsCta')}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New posts */}
      {featured && (
        <section className="mx-auto max-w-[1200px] px-6 py-14 lg:px-10 lg:py-20">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight text-text-1">{t('featuredTitle')}</h2>
            <Link href="/articles" className="text-sm font-medium text-accent-500 hover:underline">
              {t('latestAll')} →
            </Link>
          </div>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <Link
              href={`/articles/${featured.slug}`}
              className="group overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface"
            >
              {featuredCover && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={featuredCover} alt="" className="aspect-[2/1] w-full object-cover" />
              )}
              <div className="p-6">
                <p className="text-xs text-text-3">
                  {featured.reading_time ? ta('minRead', { minutes: featured.reading_time }) : null}
                  {featured.published_at ? ` · ${formatDate(featured.published_at, locale as Locale)}` : null}
                </p>
                <h3 className="mt-2 text-2xl font-semibold leading-snug tracking-tight text-text-1 group-hover:text-accent-500">
                  {featured.title}
                </h3>
                {featured.excerpt && (
                  <p className="mt-3 leading-relaxed text-text-2">{featured.excerpt}</p>
                )}
              </div>
            </Link>
            <div className="flex flex-col gap-4">
              {rest.slice(0, 3).map((a) => (
                <ArticleCard key={a.id} article={a} locale={locale as Locale} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Free tool */}
      <section className="mx-auto max-w-[1200px] px-6 pb-14 lg:px-10">
        <div className="flex flex-col gap-6 rounded-[var(--radius-lg)] border border-accent-500/30 bg-accent-50 p-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-[640px]">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-500">{t('toolEyebrow')}</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-text-1">{t('toolTitle')}</h2>
            <p className="mt-2 leading-relaxed text-text-2">{t('toolBody')}</p>
          </div>
          <Button asChild size="lg">
            <Link href="/products/ai-cost-calculator">{t('toolCta')}</Link>
          </Button>
        </div>
      </section>

      {/* Subscribe */}
      <section id="newsletter" className="mx-auto max-w-[1200px] scroll-mt-24 px-6 pb-16 lg:px-10 lg:pb-24">
        <SubscribeBlock />
      </section>

      {/* Contact CTA */}
      <section className="mx-auto max-w-[1200px] px-6 pb-24 lg:px-10 lg:pb-32">
        <div className="rounded-[var(--radius-lg)] border border-border p-10 text-center">
          <h2 className="text-xl font-semibold tracking-tight text-text-1">
            {t('contactCtaTitle')}
          </h2>
          <div className="mt-5">
            <Button asChild>
              <Link href="/contact">{t('contactCtaButton')} →</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
