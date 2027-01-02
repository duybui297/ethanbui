'use client';

import * as React from 'react';

/**
 * Thin progress bar under the header, plus anonymous read-depth events
 * (25/50/75/100%) sent once per page view. No personal data is sent.
 */
export function ReadingProgress({ slug, locale }: { slug: string; locale: string }) {
  const [pct, setPct] = React.useState(0);
  const sent = React.useRef(new Set<number>());

  React.useEffect(() => {
    const target = document.getElementById('article-body');
    if (!target) return;
    const onScroll = () => {
      const rect = target.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const read = Math.min(Math.max(-rect.top + window.innerHeight * 0.4, 0), Math.max(total, 1));
      const p = total > 0 ? Math.round((read / total) * 100) : 100;
      setPct(p);
      for (const step of [25, 50, 75, 100]) {
        if (p >= step && !sent.current.has(step)) {
          sent.current.add(step);
          const body = JSON.stringify({ slug, locale, kind: 'depth', value: String(step) });
          if (navigator.sendBeacon) {
            navigator.sendBeacon('/api/engage', new Blob([body], { type: 'application/json' }));
          } else {
            fetch('/api/engage', { method: 'POST', body, headers: { 'Content-Type': 'application/json' }, keepalive: true }).catch(() => {});
          }
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [slug, locale]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent"
    >
      <div className="h-full bg-accent-500 transition-[width] duration-150" style={{ width: `${pct}%` }} />
    </div>
  );
}
