-- Anonymous reader signals for ethanbui.net: read depth (25/50/75/100) and
-- the one-tap "was this useful?" poll. No personal data is stored.
create table if not exists public.article_events (
  id bigint generated always as identity primary key,
  slug text not null,
  locale text not null check (locale in ('vi', 'en')),
  kind text not null check (kind in ('depth', 'poll')),
  value text not null,
  created_at timestamptz not null default now()
);

create index if not exists article_events_slug_kind_idx
  on public.article_events (slug, kind);

-- Only the server (service role) reads and writes. No public policies.
alter table public.article_events enable row level security;
