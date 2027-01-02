// Reader-facing topics, reading paths and series for ethanbui.net.
// Articles are mapped by slug (VI and EN slugs differ). An article that is
// not listed here falls back to a topic by its category, so new posts still
// land somewhere; list it here to place it exactly.

export type TopicSlug = 'careers' | 'agents' | 'delivery';

export const TOPICS: {
  slug: TopicSlug;
  name_vi: string;
  name_en: string;
}[] = [
  { slug: 'careers', name_vi: 'Nghề IT thời AI', name_en: 'Tech careers in the AI era' },
  { slug: 'agents', name_vi: 'Làm việc với AI agent', name_en: 'Working with AI agents' },
  { slug: 'delivery', name_vi: 'Vận hành delivery', name_en: 'Running delivery with AI' }
];

const TOPIC_BY_SLUG: Record<string, TopicSlug> = {
  // careers
  'cat-junior-nam-2028-ai-lam-senior': 'careers',
  'cutting-juniors-who-becomes-senior-2028': 'careers',
  'junior-va-senior-dung-ai-lam-gi': 'careers',
  'juniors-vs-seniors-using-ai': 'careers',
  'da-nang-it-agentic-ai': 'careers',
  'forward-deployed-engineer-self-assessment': 'careers',
  // agents
  'coi-coding-agent-la-mot-team': 'agents',
  'coding-agent-as-a-team': 'agents',
  'quy-trinh-team-agent': 'agents',
  'agent-team-process': 'agents',
  'team-agent-thuc-chien': 'agents',
  'agent-team-in-the-field': 'agents',
  'sop-hang-tuan-cho-code-review-co-ai': 'agents',
  'weekly-sop-ai-code-review': 'agents',
  // delivery
  'review-code-ai-ai-chiu-trach-nhiem': 'delivery',
  'who-is-accountable-for-ai-written-code': 'delivery',
  'don-vi-phan-mem-ai-native-2027': 'delivery',
  'ai-native-software-unit-2027': 'delivery',
  'ai-automation-hidden-costs': 'delivery'
};

const TOPIC_BY_CATEGORY: Record<string, TopicSlug> = {
  'agent-development-lifecycle': 'agents',
  'ai-in-production': 'delivery',
  'second-brain-for-company': 'delivery'
};

export function topicFor(article: {
  slug: string;
  categories: { slug: string }[];
}): TopicSlug | null {
  if (TOPIC_BY_SLUG[article.slug]) return TOPIC_BY_SLUG[article.slug];
  for (const c of article.categories) {
    if (TOPIC_BY_CATEGORY[c.slug]) return TOPIC_BY_CATEGORY[c.slug];
  }
  return null;
}

// Series: read in order. Each part lists its VI and EN slug.
export const SERIES = [
  {
    slug: 'adlc',
    name_vi: 'Từ SDLC đến ADLC: làm dự án khi agent viết code',
    name_en: 'From SDLC to ADLC: running projects when agents write the code',
    parts: [
      { vi: 'tu-sdlc-den-adlc', en: 'sdlc-to-adlc' },
      { vi: 'adlc-intent-va-spec', en: 'adlc-intent-and-spec' },
      { vi: 'adlc-chi-dan-va-hang-rao', en: 'adlc-guardrails' },
      { vi: 'adlc-eval-va-deploy', en: 'adlc-evals-and-deploy' },
      { vi: 'adlc-vong-lap-khep-kin', en: 'adlc-feedback-loop' }
    ]
  }
] as const;

export type SeriesInfo = {
  slug: string;
  name: string;
  index: number; // 0-based
  total: number;
  slugs: string[];
};

export function seriesFor(slug: string, locale: 'vi' | 'en'): SeriesInfo | null {
  for (const s of SERIES) {
    const slugs: string[] = s.parts.map((p) => p[locale]);
    const index = slugs.indexOf(slug);
    if (index >= 0) {
      return {
        slug: s.slug,
        name: locale === 'vi' ? s.name_vi : s.name_en,
        index,
        total: slugs.length,
        slugs
      };
    }
  }
  return null;
}

export function isSeriesPart(slug: string): boolean {
  return SERIES.some((s) => s.parts.some((p) => p.vi === slug || p.en === slug));
}

// "Start here" paths: 3 picks per reader type, in reading order.
export type ReadingPath = {
  slug: 'student' | 'dev' | 'manager';
  picks: { vi: string; en: string }[];
};

export const READING_PATHS: ReadingPath[] = [
  {
    slug: 'student',
    picks: [
      { vi: 'cat-junior-nam-2028-ai-lam-senior', en: 'cutting-juniors-who-becomes-senior-2028' },
      { vi: 'junior-va-senior-dung-ai-lam-gi', en: 'juniors-vs-seniors-using-ai' },
      { vi: 'forward-deployed-engineer-self-assessment', en: 'forward-deployed-engineer-self-assessment' }
    ]
  },
  {
    slug: 'dev',
    picks: [
      { vi: 'coi-coding-agent-la-mot-team', en: 'coding-agent-as-a-team' },
      { vi: 'adlc-intent-va-spec', en: 'adlc-intent-and-spec' },
      { vi: 'review-code-ai-ai-chiu-trach-nhiem', en: 'who-is-accountable-for-ai-written-code' }
    ]
  },
  {
    slug: 'manager',
    picks: [
      { vi: 'tu-sdlc-den-adlc', en: 'sdlc-to-adlc' },
      { vi: 'ai-automation-hidden-costs', en: 'ai-automation-hidden-costs' },
      { vi: 'don-vi-phan-mem-ai-native-2027', en: 'ai-native-software-unit-2027' }
    ]
  }
];
