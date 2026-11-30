// Tabs on the /articles (Writing) page. Each tab is a category slug.
// Order here = tab order. The first tab is the default.
export const WRITING_SECTIONS = [
  {
    slug: 'agent-development-lifecycle',
    name_en: 'Agent Development Life Cycle',
    name_vi: 'Agent Development Life Cycle'
  },
  {
    slug: 'second-brain-for-company',
    name_en: 'Second Brain for Company',
    name_vi: 'Second Brain for Company'
  },
  {
    slug: 'ai-in-production',
    name_en: 'AI in Productions',
    name_vi: 'AI in Productions'
  }
] as const;

export type WritingSectionSlug = (typeof WRITING_SECTIONS)[number]['slug'];
