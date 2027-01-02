import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Link } from '@/lib/i18n/routing';
import { AiCostCalculator } from '@/components/tools/ai-cost-calculator';

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'calc' });
  return { title: t('title'), description: t('subtitle') };
}

export default async function AiCostCalculatorPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('calc');
  const relatedSlug =
    locale === 'vi' ? 'cat-junior-nam-2028-ai-lam-senior' : 'cutting-juniors-who-becomes-senior-2028';

  return (
    <div className="mx-auto max-w-[1100px] px-6 pb-24 pt-14 lg:px-10 lg:pt-20">
      <p className="text-xs font-semibold uppercase tracking-wider text-accent-500">{t('badge')}</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-text-1 md:text-5xl">{t('title')}</h1>
      <p className="mt-4 max-w-[680px] text-lg leading-relaxed text-text-2">{t('subtitle')}</p>
      <div className="mt-10">
        <AiCostCalculator />
      </div>
      <p className="mt-8 text-sm text-text-3">{t('footnote')}</p>
      <p className="mt-4 text-sm">
        <Link href={`/articles/${relatedSlug}`} className="font-medium text-accent-500 hover:underline">
          {t('related')} →
        </Link>
      </p>
    </div>
  );
}
