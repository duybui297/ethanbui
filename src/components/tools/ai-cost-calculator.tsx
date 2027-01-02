'use client';

import * as React from 'react';
import { useLocale, useTranslations } from 'next-intl';

type Inputs = {
  task: string;
  tasksPerMonth: number;
  manualMin: number;
  personRate: number;
  inTokens: number;
  outTokens: number;
  priceIn: number;
  priceOut: number;
  attempts: number;
  reviewMin: number;
  reviewerRate: number;
  reworkRate: number;
  fixMin: number;
  seats: number;
  setupHours: number;
  fx: number;
};

// Example numbers for a generic team, not anyone's real data.
const DEFAULTS: Omit<Inputs, 'task'> = {
  tasksPerMonth: 200,
  manualMin: 120,
  personRate: 250000,
  inTokens: 30000,
  outTokens: 6000,
  priceIn: 0,
  priceOut: 0,
  attempts: 1.5,
  reviewMin: 20,
  reviewerRate: 400000,
  reworkRate: 20,
  fixMin: 45,
  seats: 0,
  setupHours: 16,
  fx: 26100
};

export function compute(i: Inputs, reviewMinOverride?: number) {
  const reviewMin = reviewMinOverride ?? i.reviewMin;
  const model = (i.attempts * (i.inTokens * i.priceIn + i.outTokens * i.priceOut) / 1_000_000) * i.fx;
  const review = (reviewMin / 60) * i.reviewerRate;
  const rework = (i.reworkRate / 100) * (i.fixMin / 60) * i.reviewerRate;
  const ai = model + review + rework;
  const manual = (i.manualMin / 60) * i.personRate;
  const monthly = (manual - ai) * i.tasksPerMonth - i.seats;
  const setup = i.setupHours * i.reviewerRate;
  const payback = monthly > 0 ? setup / monthly : null;
  // Review minutes at which AI cost equals manual cost.
  const perMin = i.reviewerRate / 60;
  const breakEven = perMin > 0 ? (manual - model - rework) / perMin : null;
  return { model, review, rework, ai, manual, monthly, payback, breakEven };
}

export function AiCostCalculator() {
  const t = useTranslations('calc');
  const locale = useLocale();
  const [v, setV] = React.useState<Inputs>({ task: t('taskLabelDefault'), ...DEFAULTS });
  const [copied, setCopied] = React.useState(false);
  const r = compute(v);

  const fmt = (n: number) =>
    new Intl.NumberFormat(locale === 'vi' ? 'vi-VN' : 'en-US', { maximumFractionDigits: 0 }).format(Math.round(n));
  const vnd = (n: number) => `${fmt(n)} ₫`;

  const parts = [
    { key: 'model', label: t('model'), value: r.model, cls: 'bg-text-3' },
    { key: 'review', label: t('review'), value: r.review, cls: 'bg-accent-500' },
    { key: 'rework', label: t('rework'), value: r.rework, cls: 'bg-accent-600' }
  ] as const;
  const top = [...parts].sort((a, b) => b.value - a.value)[0];
  const topPct = r.ai > 0 ? Math.round((top.value / r.ai) * 100) : 0;
  const verdict =
    top.key === 'review'
      ? t('verdictReview', { pct: topPct })
      : top.key === 'rework'
        ? t('verdictRework', { pct: topPct })
        : t('verdictModel', { pct: topPct });

  // Sensitivity chart: AI cost per task vs review minutes 0..60.
  const W = 560, H = 180, P = 28;
  const pts = Array.from({ length: 13 }, (_, k) => k * 5).map((m) => ({ m, c: compute(v, m).ai }));
  const maxC = Math.max(r.manual, ...pts.map((p) => p.c), 1) * 1.1;
  const x = (m: number) => P + (m / 60) * (W - 2 * P);
  const y = (c: number) => H - P - (c / maxC) * (H - 2 * P);
  const be = r.breakEven !== null && r.breakEven >= 0 && r.breakEven <= 60 ? r.breakEven : null;

  function set<K extends keyof Inputs>(k: K, val: string) {
    setV((p) => ({ ...p, [k]: k === 'task' ? val : Math.max(0, Number(val) || 0) }));
  }

  async function copy() {
    const lines = [
      `${t('title')} · ${v.task}`,
      `${t('aiPerTask')}: ${vnd(r.ai)} (${t('model')} ${vnd(r.model)}, ${t('review')} ${vnd(r.review)}, ${t('rework')} ${vnd(r.rework)})`,
      `${t('manualPerTask')}: ${vnd(r.manual)}`,
      `${t('monthly')}: ${vnd(Math.abs(r.monthly))} ${r.monthly >= 0 ? t('saving') : t('loss')}`,
      `${t('payback')}: ${r.payback !== null ? t('months', { n: r.payback.toFixed(1) }) : t('noPayback')}`,
      verdict,
      'ethanbui.net'
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  }

  const field = (k: keyof Inputs, label: string, opts: { step?: number; placeholder?: string } = {}) => (
    <label key={k} className="flex flex-col gap-1.5 text-sm">
      <span className="text-text-2">{label}</span>
      <input
        type={k === 'task' ? 'text' : 'number'}
        inputMode={k === 'task' ? 'text' : 'decimal'}
        min={0}
        step={opts.step ?? 'any'}
        placeholder={opts.placeholder}
        value={k === 'task' ? v.task : v[k] === 0 && opts.placeholder ? '' : String(v[k])}
        onChange={(e) => set(k, e.target.value)}
        className="h-11 rounded-[var(--radius-md)] border border-border-hi bg-bg px-3 text-base text-text-1 focus:border-accent-500 focus:outline-none"
      />
    </label>
  );

  const group = (title: string, children: React.ReactNode) => (
    <fieldset className="rounded-[var(--radius-lg)] border border-border p-5">
      <legend className="px-1 text-xs font-semibold uppercase tracking-wider text-text-3">{title}</legend>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="flex flex-col gap-5">
        {group(t('groupTask'), [field('task', t('taskLabel')), field('tasksPerMonth', t('tasksPerMonth'))])}
        {group(t('groupManual'), [field('manualMin', t('manualMin')), field('personRate', t('personRate'))])}
        {group(t('groupAi'), [
          field('inTokens', t('inTokens')),
          field('outTokens', t('outTokens')),
          field('priceIn', t('priceIn'), { placeholder: t('pricePlaceholder') }),
          field('priceOut', t('priceOut'), { placeholder: t('pricePlaceholder') }),
          field('attempts', t('attempts'), { step: 0.1 }),
          field('fx', t('fx'))
        ])}
        {group(t('groupHuman'), [
          field('reviewMin', t('reviewMin')),
          field('reviewerRate', t('reviewerRate')),
          field('reworkRate', t('reworkRate')),
          field('fixMin', t('fixMin'))
        ])}
        {group(t('groupFixed'), [field('seats', t('seats')), field('setupHours', t('setupHours'))])}
      </div>

      <div className="flex flex-col gap-5 lg:sticky lg:top-24 lg:self-start" aria-live="polite">
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-[var(--radius-lg)] border border-accent-500/40 bg-accent-50 p-5">
            <p className="text-sm text-text-2">{t('aiPerTask')}</p>
            <p className="mt-1 text-2xl font-semibold text-text-1 md:text-3xl">{vnd(r.ai)}</p>
          </div>
          <div className="rounded-[var(--radius-lg)] border border-border p-5">
            <p className="text-sm text-text-2">{t('manualPerTask')}</p>
            <p className="mt-1 text-2xl font-semibold text-text-1 md:text-3xl">{vnd(r.manual)}</p>
          </div>
        </div>

        <div className="rounded-[var(--radius-lg)] border border-border p-5 text-sm">
          <p className="text-text-2">
            {t('monthly')}:{' '}
            <span className={r.monthly >= 0 ? 'font-semibold text-success' : 'font-semibold text-danger'}>
              {vnd(Math.abs(r.monthly))} {r.monthly >= 0 ? t('saving') : t('loss')}
            </span>
          </p>
          <p className="mt-1 text-text-2">
            {t('payback')}:{' '}
            <span className="font-semibold text-text-1">
              {r.payback !== null ? t('months', { n: r.payback.toFixed(1) }) : t('noPayback')}
            </span>
          </p>
        </div>

        <div className="rounded-[var(--radius-lg)] border border-border p-5">
          <p className="text-sm font-semibold text-text-1">{t('breakdown')}</p>
          <div className="mt-3 flex h-4 overflow-hidden rounded-full bg-bg-muted">
            {parts.map((p) =>
              r.ai > 0 && p.value > 0 ? (
                <div key={p.key} className={p.cls} style={{ width: `${(p.value / r.ai) * 100}%` }} />
              ) : null
            )}
          </div>
          <ul className="mt-3 grid grid-cols-3 gap-2 text-xs text-text-2">
            {parts.map((p) => (
              <li key={p.key} className="flex items-center gap-1.5">
                <span className={`h-2.5 w-2.5 rounded-full ${p.cls}`} aria-hidden="true" />
                {p.label}: {r.ai > 0 ? Math.round((p.value / r.ai) * 100) : 0}%
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-text-1">{verdict}</p>
          {v.priceIn === 0 && v.priceOut === 0 && (
            <p className="mt-2 text-xs text-text-3">{t('needPrice')}</p>
          )}
        </div>

        <figure className="rounded-[var(--radius-lg)] border border-border p-5">
          <figcaption className="text-sm font-semibold text-text-1">{t('sensitivity')}</figcaption>
          <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={t('sensitivity')}>
            <line x1={P} y1={y(r.manual)} x2={W - P} y2={y(r.manual)} stroke="currentColor" className="text-text-3" strokeDasharray="4 4" />
            <polyline
              fill="none"
              stroke="currentColor"
              className="text-accent-500"
              strokeWidth={2.5}
              points={pts.map((p) => `${x(p.m)},${y(p.c)}`).join(' ')}
            />
            {be !== null && <circle cx={x(be)} cy={y(r.manual)} r={5} className="fill-accent-500" />}
            {[0, 15, 30, 45, 60].map((m) => (
              <text key={m} x={x(m)} y={H - 8} textAnchor="middle" className="fill-text-3 text-[11px]">
                {m}
              </text>
            ))}
          </svg>
          <p className="mt-2 text-xs text-text-2">
            {be !== null ? t('breakEven', { n: Math.round(be) }) : t('breakEvenNone')}
          </p>
        </figure>

        <button
          type="button"
          onClick={copy}
          className="h-11 rounded-[var(--radius-md)] bg-accent-500 px-5 text-sm font-semibold text-white hover:bg-accent-600"
        >
          {copied ? t('copied') : t('copy')}
        </button>
      </div>
    </div>
  );
}
