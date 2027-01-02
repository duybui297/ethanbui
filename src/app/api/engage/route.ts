import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createSupabaseAdminClient } from '@/lib/supabase/admin';

// Anonymous reader signals: read depth and the one-tap poll under each post.
// Nothing personal is stored (no IP, no email, no cookie id).

const PostSchema = z.object({
  slug: z.string().min(1).max(200).regex(/^[a-z0-9-]+$/),
  locale: z.enum(['vi', 'en']),
  kind: z.enum(['depth', 'poll']),
  value: z.string().min(1).max(20)
});

const VALID: Record<'depth' | 'poll', string[]> = {
  depth: ['25', '50', '75', '100'],
  poll: ['useful', 'idea', 'not']
};

export async function POST(req: Request) {
  const raw = await req.text().catch(() => '');
  let body: unknown = {};
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }
  const parsed = PostSchema.safeParse(body);
  if (!parsed.success || !VALID[parsed.data.kind].includes(parsed.data.value)) {
    return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
  }

  const supabase = createSupabaseAdminClient();
  const { error } = await supabase.from('article_events').insert(parsed.data);
  if (error) {
    // Table missing or DB down: readers should never see an error for this.
    console.error('engage insert', error.message);
  }
  return NextResponse.json({ ok: true });
}

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get('slug') ?? '';
  if (!/^[a-z0-9-]{1,200}$/.test(slug)) {
    return NextResponse.json({ error: 'slug required' }, { status: 400 });
  }
  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase
    .from('article_events')
    .select('value')
    .eq('slug', slug)
    .eq('kind', 'poll');
  if (error) {
    return NextResponse.json({ counts: { useful: 0, idea: 0, not: 0 } });
  }
  const counts = { useful: 0, idea: 0, not: 0 } as Record<string, number>;
  for (const row of data ?? []) counts[row.value] = (counts[row.value] ?? 0) + 1;
  return NextResponse.json({ counts });
}
