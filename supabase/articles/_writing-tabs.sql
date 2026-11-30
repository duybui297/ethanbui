-- Writing page tabs: 3 categories + map every live article into one tab.
-- Safe to re-run. Run AFTER the 5 ADLC article SQL files.
begin;

insert into public.categories (slug, name_en, name_vi) values
  ('agent-development-lifecycle', 'Agent Development Life Cycle', 'Agent Development Life Cycle'),
  ('second-brain-for-company', 'Second Brain for Company', 'Second Brain for Company'),
  ('ai-in-production', 'AI in Productions', 'AI in Productions')
on conflict (slug) do update set name_en = excluded.name_en, name_vi = excluded.name_vi;

-- EN slug -> (tab, order inside the tab)
create temp table _map (en_slug text, cat_slug text, ord int) on commit drop;
insert into _map values
  ('sdlc-to-adlc',              'agent-development-lifecycle', 1),
  ('adlc-intent-and-spec',      'agent-development-lifecycle', 2),
  ('adlc-guardrails',           'agent-development-lifecycle', 3),
  ('adlc-evals-and-deploy',     'agent-development-lifecycle', 4),
  ('adlc-feedback-loop',        'agent-development-lifecycle', 5),
  ('coding-agent-as-a-team',    'agent-development-lifecycle', 6),
  ('agent-team-process',        'agent-development-lifecycle', 7),
  ('agent-team-in-the-field',   'agent-development-lifecycle', 8),
  ('weekly-sop-ai-code-review', 'agent-development-lifecycle', 9),
  ('ai-automation-hidden-costs','ai-in-production', 1),
  ('forward-deployed-engineer-self-assessment', 'ai-in-production', 2);

-- every article row (EN + its VI translation) for each mapped EN slug
create temp table _rows on commit drop as
select e.id as en_id, x.id as article_id, m.cat_slug, m.ord
from _map m
join public.articles e on e.locale = 'en' and e.slug = m.en_slug
join public.articles x
  on x.id = e.id or x.id = e.translation_of or x.translation_of = e.id;

-- one tab per article: drop old category links, add the new one
delete from public.article_categories ac
using _rows r where ac.article_id = r.article_id;

insert into public.article_categories (article_id, category_id)
select r.article_id, c.id
from _rows r join public.categories c on c.slug = r.cat_slug
on conflict do nothing;

-- order inside each tab (VI mirrors EN)
update public.articles a set display_order = r.ord
from _rows r where a.id = r.en_id;

commit;

-- check: tab, locale, slug
select c.slug as tab, a.locale, a.display_order, a.slug, a.status
from public.article_categories ac
join public.categories c on c.id = ac.category_id
join public.articles a on a.id = ac.article_id
where c.slug in ('agent-development-lifecycle','second-brain-for-company','ai-in-production')
order by c.slug, a.locale, a.display_order;
