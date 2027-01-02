'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';

const OPTIONS = ['useful', 'idea', 'not'] as const;
type Option = (typeof OPTIONS)[number];

/** One-tap "was this useful?" poll. Stores an anonymous count only. */
export function ArticlePoll({ slug, locale }: { slug: string; locale: string }) {
  const t = useTranslations('article');
  const storageKey = `poll:${slug}`;
  const [voted, setVoted] = React.useState<Option | null>(null);
  const [counts, setCounts] = React.useState<Record<Option, number> | null>(null);

  React.useEffect(() => {
    const prev = window.localStorage.getItem(storageKey) as Option | null;
    if (prev && OPTIONS.includes(prev)) {
      setVoted(prev);
      load();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);

  async function load() {
    try {
      const res = await fetch(`/api/engage?slug=${encodeURIComponent(slug)}`);
      if (res.ok) setCounts((await res.json()).counts);
    } catch {
      /* results are optional */
    }
  }

  async function vote(option: Option) {
    setVoted(option);
    window.localStorage.setItem(storageKey, option);
    try {
      await fetch('/api/engage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, locale, kind: 'poll', value: option })
      });
    } catch {
      /* ignore */
    }
    load();
  }

  const labels: Record<Option, string> = {
    useful: t('pollUseful'),
    idea: t('pollIdea'),
    not: t('pollNot')
  };
  const total = counts ? OPTIONS.reduce((n, o) => n + (counts[o] ?? 0), 0) : 0;

  return (
    <section className="mt-12 rounded-[var(--radius-lg)] border border-accent-500/30 bg-accent-50 p-6">
      <h2 className="text-base font-semibold text-text-1">{t('pollQuestion')}</h2>
      {!voted ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {OPTIONS.map((o) => (
            <button
              key={o}
              type="button"
              onClick={() => vote(o)}
              className="min-h-11 rounded-full border border-accent-500 px-4 text-sm font-medium text-text-1 transition-colors hover:bg-accent-500 hover:text-white"
            >
              {labels[o]}
            </button>
          ))}
        </div>
      ) : (
        <div className="mt-3">
          <p className="text-sm text-text-2">{t('pollThanks')}</p>
          <ul className="mt-3 space-y-2">
            {OPTIONS.map((o) => {
              const n = counts?.[o] ?? 0;
              const pct = total ? Math.round((n / total) * 100) : 0;
              return (
                <li key={o}>
                  <div className="flex justify-between text-sm">
                    <span className={o === voted ? 'font-semibold text-text-1' : 'text-text-2'}>{labels[o]}</span>
                    <span className="text-text-3">{counts ? `${pct}%` : ''}</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-bg-muted">
                    <div className="h-2 rounded-full bg-accent-500" style={{ width: `${pct}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
          {counts && <p className="mt-2 text-xs text-text-3">{t('pollVotes', { count: total })}</p>}
        </div>
      )}
    </section>
  );
}
