#!/usr/bin/env node
// publish-article.mjs — build one ethanbui.net article from an ARTICLES/<slug>/ folder.
//
//   node scripts/publish-article.mjs <article-dir> [--check] [--out <dir>] [--print-md]
//
// Reads  <article-dir>/article.json            metadata (see ARTICLES/README.md)
//        <article-dir>/en.md | vi.md           body in Markdown (wins if present), or
//        <article-dir>/01-ethanbui-en.html     body in HTML from the content pipeline
//        <article-dir>/02-ethanbui-vi.html
//        <article-dir>/images/...              inline images referenced as images/...
//        <article-dir>/thumbnails/ethanbui-cover.png (or cover.png)  cover
// Writes supabase/articles/<slug>.sql          UPSERT, safe to re-run -> paste into Supabase SQL Editor
//        public/article-images/<image_dir>/... only the images the article actually uses
//
// --check     validate everything, write nothing
// --out DIR   write the .sql into DIR instead of supabase/articles (images are not copied)
// --print-md  print the final Markdown bodies to stdout
//
// No dependencies: runs with plain Node 18+.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const flag = (f) => argv.includes(f);
const optVal = (f) => { const i = argv.indexOf(f); return i >= 0 ? argv[i + 1] : undefined; };
const positional = argv.filter((a, i) => !a.startsWith('--') && argv[i - 1] !== '--out');

const die = (m) => { console.error(`✗ ${m}`); process.exit(1); };
const errors = [];
const warnings = [];

if (!positional[0]) die('Usage: node scripts/publish-article.mjs <article-dir> [--check] [--out <dir>] [--print-md]');
const DIR = path.resolve(positional[0]);
const CHECK = flag('--check');
const OUT = optVal('--out');
const LOCALES = ['en', 'vi'];

// ---------------------------------------------------------------- config
const cfgPath = path.join(DIR, 'article.json');
if (!fs.existsSync(cfgPath)) die(`Không thấy article.json trong ${DIR}`);
let cfg;
try { cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8')); } catch (e) { die(`article.json không phải JSON hợp lệ: ${e.message}`); }

const folder = path.basename(DIR);
const baseSlug = cfg.slug || folder;
const imageDir = cfg.image_dir || baseSlug;
const status = cfg.status || 'published';
if (!['draft', 'published'].includes(status)) die(`status phải là "draft" hoặc "published" (đang là "${status}")`);
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(imageDir)) die(`image_dir không hợp lệ: "${imageDir}"`);

// ---------------------------------------------------------------- HTML -> Markdown (subset the pipeline emits)
const VOID = new Set(['img', 'br', 'hr', 'meta', 'link', 'input', 'source', 'wbr']);
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', hellip: '…',
  lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', laquo: '«', raquo: '»', middot: '·', bull: '•', rarr: '→', larr: '←',
  times: '×', copy: '©', reg: '®', trade: '™', deg: '°', euro: '€' };
const decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
  if (e[0] === '#') return String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
  return ENT[e.toLowerCase()] ?? m;
});

function parseHtml(src) {
  const root = { tag: '#root', attrs: {}, children: [] };
  const stack = [root];
  const re = /<!--[\s\S]*?-->|<\/?([a-zA-Z][a-zA-Z0-9]*)((?:\s+[^\s=>\/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*\/?>|[^<]+|</g;
  let m;
  while ((m = re.exec(src))) {
    const tok = m[0];
    if (tok.startsWith('<!--')) continue;
    const top = stack[stack.length - 1];
    if (m[1]) {
      const tag = m[1].toLowerCase();
      if (tok.startsWith('</')) {
        const idx = stack.map((n) => n.tag).lastIndexOf(tag);
        if (idx > 0) stack.length = idx;
        continue;
      }
      const attrs = {};
      (m[2] || '').replace(/([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g, (_, k, a, b, c) => {
        attrs[k.toLowerCase()] = decode(a ?? b ?? c ?? '');
      });
      const node = { tag, attrs, children: [] };
      top.children.push(node);
      if (!VOID.has(tag) && !tok.endsWith('/>')) stack.push(node);
    } else {
      top.children.push({ text: tok });
    }
  }
  return root;
}

const textOf = (n) => (n.text !== undefined ? decode(n.text) : n.children.map(textOf).join(''));

function wrap(mark, inner) {
  const lead = inner.match(/^\s*/)[0], trail = inner.match(/\s*$/)[0], core = inner.trim();
  return core ? `${lead}${mark}${core}${mark}${trail}` : inner;
}

function inline(nodes) {
  let out = '';
  for (const n of nodes) {
    if (n.text !== undefined) { out += decode(n.text).replace(/\s+/g, ' '); continue; }
    switch (n.tag) {
      case 'em': case 'i': out += wrap('*', inline(n.children)); break;
      case 'strong': case 'b': out += wrap('**', inline(n.children)); break;
      case 'code': out += '`' + textOf(n) + '`'; break;
      case 'a': out += `[${inline(n.children).trim()}](${n.attrs.href || ''})`; break;
      case 'br': out += '  \n'; break;
      case 'img': out += `![${n.attrs.alt || ''}](${n.attrs.src || ''})`; break;
      default: out += inline(n.children);
    }
  }
  return out;
}
const cleanInline = (s) => s.replace(/[ \t]*\n[ \t]*/g, (m) => (m.startsWith('  ') ? '  \n' : '\n')).replace(/ {2,}(?!\n)/g, ' ').trim();

function blocks(nodes, ctx) {
  const out = [];
  let buf = [];
  const flush = () => { const t = cleanInline(inline(buf)); if (t) out.push(t); buf = []; };
  for (const n of nodes) {
    if (n.text !== undefined || ['em', 'i', 'strong', 'b', 'code', 'a', 'br', 'span', 'sup', 'sub', 'mark'].includes(n.tag)) {
      buf.push(n); continue;
    }
    flush();
    const t = n.tag;
    if (t === 'img') {
      ctx.afterTitle = false;
      out.push(`![${n.attrs.alt || ''}](${n.attrs.src || ''})`);
    } else if (/^h[1-6]$/.test(t)) {
      const txt = cleanInline(inline(n.children));
      if (t === 'h1' && ctx.title === undefined) { ctx.title = txt; ctx.afterTitle = true; continue; }
      out.push(`${'#'.repeat(+t[1])} ${txt}`);
    } else if (t === 'p') {
      const kids = n.children.filter((c) => !(c.text !== undefined && !c.text.trim()));
      if (ctx.afterTitle && ctx.dek === undefined && kids.length === 1 && ['em', 'i'].includes(kids[0].tag)) {
        ctx.dek = cleanInline(inline(kids[0].children)); ctx.afterTitle = false; continue;
      }
      ctx.afterTitle = false;
      const txt = cleanInline(inline(n.children));
      if (txt) out.push(txt);
    } else if (t === 'figure') {
      ctx.afterTitle = false;
      const parts = [];
      const walk = (k) => { for (const c of k) {
        if (c.tag === 'img') parts.push(`![${c.attrs.alt || ''}](${c.attrs.src || ''})`);
        else if (c.tag === 'figcaption') { const cap = cleanInline(inline(c.children)); if (cap) parts.push(wrap('*', cap)); }
        else if (c.children) walk(c.children);
      } };
      walk(n.children);
      out.push(...parts);
    } else if (t === 'pre') {
      ctx.afterTitle = false;
      const code = n.children.find((c) => c.tag === 'code');
      const lang = ((code?.attrs.class || '').match(/language-(\S+)/) || [])[1] || '';
      out.push('```' + lang + '\n' + textOf(code || n).replace(/^\n/, '').replace(/\s+$/, '') + '\n```');
    } else if (t === 'blockquote') {
      ctx.afterTitle = false;
      const inner = blocks(n.children, { ...ctx, title: ctx.title ?? '', afterTitle: false }).join('\n\n');
      out.push(inner.split('\n').map((l) => (l ? `> ${l}` : '>')).join('\n'));
    } else if (t === 'ul' || t === 'ol') {
      ctx.afterTitle = false;
      let i = 1;
      const items = n.children.filter((c) => c.tag === 'li').map((li) => {
        const body = blocks(li.children, { ...ctx, title: ctx.title ?? '', afterTitle: false }).join('\n');
        const bullet = t === 'ol' ? `${i++}. ` : '- ';
        return bullet + body.split('\n').join('\n' + ' '.repeat(bullet.length));
      });
      out.push(items.join('\n'));
    } else if (t === 'table') {
      ctx.afterTitle = false;
      const rows = [];
      const walk = (k) => { for (const c of k) { if (c.tag === 'tr') rows.push(c); else if (c.children) walk(c.children); } };
      walk(n.children);
      const cells = rows.map((r) => r.children.filter((c) => c.tag === 'td' || c.tag === 'th')
        .map((c) => cleanInline(inline(c.children)).replace(/\|/g, '\\|').replace(/\n/g, ' ')));
      if (cells.length) {
        const w = Math.max(...cells.map((r) => r.length));
        const line = (r) => `| ${Array.from({ length: w }, (_, j) => r[j] ?? '').join(' | ')} |`;
        out.push([line(cells[0]), `|${' --- |'.repeat(w)}`, ...cells.slice(1).map(line)].join('\n'));
      }
    } else if (t === 'hr') {
      out.push('---');
    } else if (['style', 'script', 'head', 'title', 'meta', 'nav'].includes(t)) {
      // skip
    } else {
      out.push(...blocks(n.children, ctx)); // div, section, article, main, header, footer, ...
    }
  }
  flush();
  return out;
}

function htmlToMd(html) {
  const body = (html.match(/<article[^>]*>([\s\S]*)<\/article>/i) || html.match(/<body[^>]*>([\s\S]*)<\/body>/i) || [null, html])[1];
  const ctx = {};
  const md = blocks(parseHtml(body).children, ctx).join('\n\n');
  return { md, title: ctx.title, dek: ctx.dek };
}

// ---------------------------------------------------------------- read each locale
function findSource(loc) {
  const md = path.join(DIR, `${loc}.md`);
  if (fs.existsSync(md)) return { kind: 'md', file: md };
  const re = new RegExp(`^(\\d+-)?(ethanbui-)?${loc}\\.html$`);
  const html = fs.readdirSync(DIR).filter((f) => re.test(f)).sort();
  if (html.length > 1) warnings.push(`${loc}: có nhiều file HTML (${html.join(', ')}), dùng ${html[0]}`);
  if (html.length) return { kind: 'html', file: path.join(DIR, html[0]) };
  return null;
}

const toCopy = new Map(); // src abs -> dest abs
const urlFor = (rel) => `/article-images/${imageDir}/${rel.split(path.sep).join('/')}`;

function resolveImages(md, loc) {
  return md.replace(/!\[([^\]]*)\]\(\s*([^)\s]+)((?:\s+"[^"]*")?)\s*\)/g, (all, alt, src, title) => {
    if (/^https?:\/\//.test(src)) return all;
    if (src.startsWith('/article-images/')) {
      const p = path.join(REPO, 'public', decodeURI(src));
      const mine = src.startsWith(`/article-images/${imageDir}/`);
      if (!fs.existsSync(p) && !mine) errors.push(`${loc}: ảnh ${src} không có trong public/`);
      if (mine) {
        const rel = decodeURI(src).slice(`/article-images/${imageDir}/`.length);
        const local = path.join(DIR, 'images', rel);
        if (fs.existsSync(local)) toCopy.set(local, path.join(REPO, 'public', 'article-images', imageDir, rel));
        else if (!fs.existsSync(p)) errors.push(`${loc}: ảnh ${src} không có trong images/ lẫn public/`);
      }
      return all;
    }
    const rel = decodeURI(src).replace(/^\.\//, '');
    if (!rel.startsWith('images/')) { errors.push(`${loc}: ảnh "${src}" phải nằm trong images/`); return all; }
    const local = path.join(DIR, rel);
    if (!fs.existsSync(local)) { errors.push(`${loc}: thiếu file ảnh ${rel}`); return all; }
    const sub = rel.slice('images/'.length);
    toCopy.set(local, path.join(REPO, 'public', 'article-images', imageDir, sub));
    return `![${alt}](${urlFor(sub)}${title})`;
  });
}

const words = (s) => s.replace(/!\[[^\]]*\]\([^)]*\)|```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;

const art = {};
for (const loc of LOCALES) {
  const meta = cfg[loc] || {};
  const src = findSource(loc);
  if (!src) { errors.push(`${loc}: không có ${loc}.md hoặc file HTML (vd 0${loc === 'en' ? 1 : 2}-ethanbui-${loc}.html)`); continue; }
  let md, title, dek;
  if (src.kind === 'md') {
    md = fs.readFileSync(src.file, 'utf8').replace(/^﻿/, '').trim();
  } else {
    ({ md, title, dek } = htmlToMd(fs.readFileSync(src.file, 'utf8')));
  }
  title = meta.title || title;
  if (!title) errors.push(`${loc}: thiếu title (đặt "${loc}.title" trong article.json hoặc <h1> trong HTML)`);
  const excerpt = meta.excerpt ?? dek ?? null;
  if (!excerpt) warnings.push(`${loc}: chưa có excerpt`);
  // The site renders its own author box, so drop the pipeline's trailing "--- **Ethan Bui** ..." signature.
  if (!cfg.keep_signature) md = md.replace(/\n+---\n+\*\*Ethan Bui\*\*[\s\S]*$/, '').trim();
  md = resolveImages(md, loc);
  if (!md.trim()) errors.push(`${loc}: nội dung trống`);
  art[loc] = {
    slug: meta.slug || baseSlug,
    title,
    excerpt,
    body: md,
    reading_time: meta.reading_time ?? Math.max(1, Math.round(words(md) / 230)),
    meta_title: meta.meta_title ?? title,
    meta_description: meta.meta_description ?? excerpt,
    source: path.relative(DIR, src.file),
  };
}

// cover
let coverUrl = null;
const coverCands = cfg.cover ? [cfg.cover] : ['thumbnails/ethanbui-cover.png', 'cover.png', 'ethanbui-cover.png', 'thumbnails/ethanbui-cover.jpg', 'cover.jpg'];
const coverRel = coverCands.find((c) => fs.existsSync(path.join(DIR, c)));
if (cfg.cover && !coverRel) errors.push(`không thấy cover "${cfg.cover}"`);
if (coverRel) {
  const ext = path.extname(coverRel).toLowerCase();
  toCopy.set(path.join(DIR, coverRel), path.join(REPO, 'public', 'article-images', imageDir, `cover${ext}`));
  coverUrl = urlFor(`cover${ext}`);
}
// Thumbnail/OG: explicit per-locale or shared og_image_url wins. "og": "cover" uses the cover image.
// Default is the site's own OG route (variant=thumb), same as every article since update_article_thumbnails.sql.
const ogRoute = (loc) => {
  const a = art[loc];
  const eyebrow = cfg.category ? (loc === 'vi' ? cfg.category.name_vi : cfg.category.name_en) : '';
  const q = new URLSearchParams({ title: a.title, ...(eyebrow ? { eyebrow } : {}), variant: 'thumb' });
  return `https://www.ethanbui.net/api/og?${q.toString()}`;
};
for (const loc of LOCALES) if (art[loc]) {
  art[loc].og = (cfg[loc] || {}).og_image_url ?? cfg.og_image_url ?? (cfg.og === 'cover' ? coverUrl : ogRoute(loc));
}

if (art.en && art.vi && art.en.slug === art.vi.slug) { /* same slug in both locales is fine */ }
for (const loc of LOCALES) if (art[loc] && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(art[loc].slug)) errors.push(`${loc}: slug không hợp lệ "${art[loc].slug}"`);

const cat = cfg.category;
if (cat && (!cat.slug || !cat.name_en || !cat.name_vi)) errors.push('category cần đủ slug, name_en, name_vi');
const tags = cfg.tags || [];
for (const t of tags) if (!t.slug || !t.name_en || !t.name_vi) errors.push(`tag thiếu slug/name_en/name_vi: ${JSON.stringify(t)}`);

if (errors.length) {
  console.error(`\n✗ ${folder}: ${errors.length} lỗi`);
  errors.forEach((e) => console.error(`   - ${e}`));
  warnings.forEach((w) => console.error(`   ! ${w}`));
  process.exit(1);
}

// ---------------------------------------------------------------- SQL
function dq(s, base = 'q') {
  if (s === null || s === undefined) return 'null';
  s = String(s);
  let tag = `$${base}$`, i = 0;
  while (s.includes(tag)) tag = `$${base}${++i}$`;
  return `${tag}${s}${tag}`;
}

const hasOg = LOCALES.some((l) => art[l].og);
const cols = ['locale', 'slug', 'title', 'excerpt', 'body_md', 'status', 'published_at', 'reading_time', 'meta_title', 'meta_description', ...(hasOg ? ['og_image_url'] : [])];
const updates = ['title', 'excerpt', 'body_md', 'reading_time', 'meta_title', 'meta_description', ...(hasOg ? ['og_image_url'] : [])];

function insertSql(loc, extra) {
  const a = art[loc];
  const vals = [`'${loc}'`, dq(a.slug), dq(a.title), dq(a.excerpt), dq(a.body, 'body'), `'${status}'`,
    status === 'published' ? 'now()' : 'null', String(a.reading_time), dq(a.meta_title), dq(a.meta_description),
    ...(hasOg ? [dq(a.og)] : [])];
  const c = extra ? [...cols, 'translation_of'] : cols;
  if (extra) vals.push(extra);
  return `insert into public.articles (${c.join(', ')})
values
  (${vals.join(', ')})
on conflict (locale, slug) do update set
${updates.map((u) => `  ${u} = excluded.${u},`).join('\n')}
  updated_at = now();`;
}

const en = art.en, vi = art.vi;
const pairWhere = `(a.locale = 'en' and a.slug = ${dq(en.slug)}) or (a.locale = 'vi' and a.slug = ${dq(vi.slug)})`;
const sql = [
  `-- ${en.title}`,
  `-- Generated by scripts/publish-article.mjs from ARTICLES/${folder} (${new Date().toISOString().slice(0, 10)}).`,
  `-- Do not edit by hand: edit the ARTICLES folder and re-run the publish.`,
  `-- UPSERT keyed by (locale, slug). Safe to re-run. status and published_at are kept on re-run.`,
  `-- Paste into Supabase -> SQL Editor -> Run.`,
  '',
  'begin;',
  '',
  ...(cat ? [`insert into public.categories (slug, name_en, name_vi) values
  (${dq(cat.slug)}, ${dq(cat.name_en)}, ${dq(cat.name_vi)})
on conflict (slug) do nothing;`, ''] : []),
  ...(tags.length ? [`insert into public.tags (slug, name_en, name_vi) values
${tags.map((t) => `  (${dq(t.slug)}, ${dq(t.name_en)}, ${dq(t.name_vi)})`).join(',\n')}
on conflict (slug) do nothing;`, ''] : []),
  `-- EN (${en.source})`,
  insertSql('en'),
  '',
  `-- VI (${vi.source})`,
  insertSql('vi', `(select id from public.articles where locale = 'en' and slug = ${dq(en.slug)})`),
  '',
  `-- Link EN -> VI as translations`,
  `update public.articles e
set translation_of = v.id
from public.articles v
where e.locale = 'en' and e.slug = ${dq(en.slug)}
  and v.locale = 'vi' and v.slug = ${dq(vi.slug)}
  and e.translation_of is null;`,
  '',
  ...(cat ? [`insert into public.article_categories (article_id, category_id)
select a.id, c.id
from public.articles a
join public.categories c on c.slug = ${dq(cat.slug)}
where ${pairWhere}
on conflict do nothing;`, ''] : []),
  ...(tags.length ? [`insert into public.article_tags (article_id, tag_id)
select a.id, t.id
from public.articles a
join public.tags t on t.slug in (${tags.map((t) => dq(t.slug)).join(', ')})
where ${pairWhere}
on conflict do nothing;`, ''] : []),
  'commit;',
  '',
].join('\n');

// ---------------------------------------------------------------- write
if (flag('--print-md')) for (const loc of LOCALES) console.log(`\n===== ${loc} (${art[loc].source}) =====\n${art[loc].body}\n`);

const sqlDir = OUT ? path.resolve(OUT) : path.join(REPO, 'supabase', 'articles');
const sqlPath = path.join(sqlDir, `${folder}.sql`);
const same = (a, b) => fs.existsSync(b) && fs.readFileSync(a).equals(fs.readFileSync(b));
let copied = 0, unchanged = 0;

if (!CHECK) {
  fs.mkdirSync(sqlDir, { recursive: true });
  // keep the generated-date line stable if nothing else changed
  const prev = fs.existsSync(sqlPath) ? fs.readFileSync(sqlPath, 'utf8') : null;
  const strip = (s) => s.replace(/^-- Generated by .*$/m, '');
  if (!(prev && strip(prev) === strip(sql))) fs.writeFileSync(sqlPath, sql);
  if (!OUT) for (const [from, to] of toCopy) {
    if (same(from, to)) { unchanged++; continue; }
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(from, to);
    copied++;
  }
}

console.log(`✓ ${folder}${CHECK ? ' (check only, nothing written)' : ''}`);
for (const loc of LOCALES) {
  const a = art[loc];
  console.log(`   ${loc}: /${loc}/articles/${a.slug}  "${a.title}"  (${a.reading_time} min, từ ${a.source})`);
}
console.log(`   status: ${status}   category: ${cat ? cat.slug : '-'}   tags: ${tags.map((t) => t.slug).join(', ') || '-'}`);
console.log(`   ảnh: ${toCopy.size} file -> public/article-images/${imageDir}/${CHECK || OUT ? '' : `  (mới/đổi ${copied}, giữ nguyên ${unchanged})`}`);
console.log(`   cover: ${coverUrl || '-'}`);
console.log(`   thumbnail/og: ${en.og || '-'}`);
if (!CHECK) console.log(`   SQL: ${path.relative(process.cwd(), sqlPath)}`);
warnings.forEach((w) => console.log(`   ! ${w}`));
