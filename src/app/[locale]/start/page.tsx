import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Link } from '@/lib/i18n/routing';
import { ArticleCard } from '@/components/article/article-card';
import { SubscribeBlock } from '@/components/site/subscribe-block';
import { listPublishedArticles } from '@/lib/articles';
import { READING_PATHS, SERIES } from '@/lib/reading-paths';
import type { Locale } from '@/lib/supabase/types';

export const revalidate = 60;

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'start' });
  return { title: t('title'), description: t('subtitle') };
}

export default async function StartPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const t = await getTranslations('start');
  const tp = await getTranslations('paths');
  const all = await listPublishedArticles(loc);
  const bySlug = new Map(all.map((a) => [a.slug, a]));

  const labels = {
    student: { who: tp('studentWho'), title: tp('studentTitle') },
    dev: { who: tp('devWho'), title: tp('devTitle') },
    manager: { who: tp('managerWho'), title: tp('managerTitle') }
  } as const;

  const series = SERIES[0];
  const firstPart = series.parts[0][loc];

  return (
    <>
      <header className="mx-auto max-w-[1200px] px-6 pb-6 pt-16 lg:px-10 lg:pt-24">
        <h1 className="text-4xl font-semibold tracking-tight text-text-1 md:text-5xl">{t('title')}</h1>
        <p className="mt-4 max-w-[680px] text-lg leading-relaxed text-text-2">{t('subtitle')}</p>
      </header>

      {READING_PATHS.map((path, i) => {
        const picks = path.picks
          .map((p) => bySlug.get(p[loc]))
          .filter((a): a is (typeof all)[number] => Boolean(a));
        if (picks.length === 0) return null;
        return (
          <section
            key={path.slug}
            id={path.slug}
            className="mx-auto max-w-[1200px] scroll-mt-24 px-6 py-10 lg:px-10"
          >
            <p className="text-sm font-semibold text-accent-500">
              {i + 1}. {labels[path.slug].who}
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-text-1">
              {labels[path.slug].title}
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {picks.map((a) => (
                <ArticleCard key={a.id} article={a} locale={loc} />
              ))}
            </div>
          </section>
        );
      })}

      {bySlug.has(firstPart) && (
        <section className="mx-auto max-w-[1200px] px-6 py-10 lg:px-10">
          <Link
            href={`/articles/${firstPart}`}
            className="flex flex-col gap-2 rounded-[var(--radius-lg)] border border-accent-500/30 bg-accent-50 p-8 transition-colors hover:border-accent-500"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-accent-500">{t('seriesTitle')}</span>
            <span className="text-2xl font-semibold tracking-tight text-text-1">
              {loc === 'vi' ? series.name_vi : series.name_en}
            </span>
            <span className="text-text-2">{t('seriesBody')}</span>
            <span className="mt-2 font-medium text-accent-500">{t('seriesCta')}</span>
          </Link>
        </section>
      )}

      <section className="mx-auto max-w-[1200px] px-6 pb-24 pt-6 lg:px-10">
        <SubscribeBlock />
      </section>
    </>
  );
}
