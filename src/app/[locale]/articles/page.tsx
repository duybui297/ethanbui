import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { ArticleCard } from '@/components/article/article-card';
import { SubscribeBlock } from '@/components/site/subscribe-block';
import { listPublishedArticles } from '@/lib/articles';
import { Link } from '@/lib/i18n/routing';
import { WRITING_SECTIONS } from '@/lib/writing-sections';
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
  const all = await listPublishedArticles(locale as Locale);

  const active =
    WRITING_SECTIONS.find((s) => s.slug === tab) ?? WRITING_SECTIONS[0];
  const inSection = (slug: string) =>
    all.filter((a) => a.categories.some((c) => c.slug === slug));
  const articles = inSection(active.slug);

  return (
    <>
      <header className="mx-auto max-w-[1200px] px-6 pb-10 pt-16 lg:px-10 lg:pt-24">
        <h1 className="text-4xl font-semibold tracking-tight text-text-1 md:text-5xl">
          {t('title')}
        </h1>
        <p className="mt-3 max-w-[640px] text-lg text-text-2">{t('subtitle')}</p>
      </header>

      <nav
        aria-label={t('title')}
        className="mx-auto max-w-[1200px] px-6 lg:px-10"
      >
        <div
          role="tablist"
          className="flex gap-6 overflow-x-auto border-b border-border-hi"
        >
          {WRITING_SECTIONS.map((s) => {
            const isActive = s.slug === active.slug;
            const count = inSection(s.slug).length;
            return (
              <Link
                key={s.slug}
                role="tab"
                aria-selected={isActive}
                href={`/articles?tab=${s.slug}`}
                scroll={false}
                className={cn(
                  '-mb-px shrink-0 whitespace-nowrap border-b-2 pb-3 text-sm font-medium transition-colors',
                  isActive
                    ? 'border-accent-500 text-text-1'
                    : 'border-transparent text-text-3 hover:text-text-1'
                )}
              >
                {locale === 'vi' ? s.name_vi : s.name_en}
                <span className="ml-2 text-xs text-text-3">{count}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      <section
        role="tabpanel"
        className="mx-auto max-w-[1200px] px-6 pb-20 pt-8 lg:px-10"
      >
        {articles.length === 0 ? (
          <p className="text-sm text-text-3">{t('tabEmpty')}</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {articles.map((a) => (
              <ArticleCard key={a.id} article={a} locale={locale as Locale} />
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
