// Writes data-driven values into the static HTML so crawlers, link previews and
// no-JS visitors see the real content. Source of truth: js/projects.js.
// Usage: node scripts/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);

const ctx = { window: {} };
vm.runInNewContext(read('js/projects.js'), ctx);
const { PROJECTS, FEATURED, SITE } = ctx.window;
const pad = n => String(n).padStart(2, '0');
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const replaceBlock = (html, name, content) => {
  const re = new RegExp(`(<!-- build:${name} -->)[\\s\\S]*?(<!-- /build:${name} -->)`);
  if (!re.test(html)) throw new Error(`marker build:${name} not found`);
  return html.replace(re, `$1${content}$2`);
};

// ---- home page ----
let index = read('index.html');
const stats = (SITE.stats || []).filter(s => s && s.value !== undefined && s.value !== null && s.value !== '');
const statHTML = stats.map(s => {
  const num = `${esc(s.prefix || '')}<span data-count="${Number(s.value)}">${Number(s.value)}</span>${esc(s.suffix || '')}`;
  const inner = `<b>${num}</b><span>${esc(s.label)}</span>`;
  return `        <div class="reveal">${s.href ? `<a href="${esc(s.href)}">${inner}</a>` : inner}</div>`;
}).join('\n');
if (index.includes('<!-- build:stats -->')) index = replaceBlock(index, 'stats', `\n      <div class="stats" id="stats">\n${statHTML}\n      </div>\n      `);
index = replaceBlock(index, 'workCount', `${pad(Math.min(FEATURED, PROJECTS.length))} projects`);
index = replaceBlock(index, 'indexCount', `${pad(PROJECTS.length)} projects`);
write('index.html', index);

console.log(`stats: ${stats.map(s => `${s.prefix || ''}${s.value}${s.suffix || ''}`).join(' · ')}`);
console.log(`counts: selected ${Math.min(FEATURED, PROJECTS.length)}, all ${PROJECTS.length}`);

// ---- static case-study pages: /work/<slug>/index.html ----
const SITE_URL = 'https://mohamed-zaky-portfolio.vercel.app';
const template = read('project.html');
const firstText = p => ((p.blocks || []).find(x => x.type === 'text') || { text: [''] }).text[0];
const setMeta = (html, attr, key, value) => {
  const re = new RegExp(`<meta ${attr}="${key}" content="[^"]*">`);
  return re.test(html) ? html.replace(re, `<meta ${attr}="${key}" content="${esc(value)}">`)
                       : html.replace('</head>', `  <meta ${attr}="${key}" content="${esc(value)}">\n</head>`);
};
for (const p of PROJECTS) {
  const url = `${SITE_URL}/work/${p.slug}/`;
  const title = `${p.name} — ${p.category} case study — Mohamed Zaky`;
  const desc = `${p.tagline} ${firstText(p)}`.replace(/\s+/g, ' ').slice(0, 300);
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  html = setMeta(html, 'name', 'description', desc);
  html = setMeta(html, 'property', 'og:type', 'article');
  html = setMeta(html, 'property', 'og:title', `${p.name} — ${p.category}`);
  html = setMeta(html, 'property', 'og:description', desc);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'property', 'og:image', `${SITE_URL}/assets/og/${p.slug}.jpg`);
  html = setMeta(html, 'name', 'twitter:title', `${p.name} — ${p.category}`);
  html = setMeta(html, 'name', 'twitter:description', desc);
  html = setMeta(html, 'name', 'twitter:image', `${SITE_URL}/assets/og/${p.slug}.jpg`);
  if (p.theme && p.theme.bg) html = setMeta(html, 'name', 'theme-color', p.theme.bg);
  html = html.replace('</head>', `  <link rel="canonical" href="${url}">\n  <link rel="preload" as="image" href="/${p.cover.replace(/^\//, '')}" fetchpriority="high">\n</head>`);
  // static, crawlable heading and intro inside the article (JS replaces it with the full layout)
  html = html.replace('<article id="caseStudy" class="case-study"></article>',
    `<article id="caseStudy" class="case-study"><header class="cs-hero"><h1 class="cs-title">${esc(p.name)}</h1><p class="cs-tagline">${esc(p.tagline)}</p></header><noscript><p class="cs-tagline">${esc(firstText(p))}</p></noscript></article>`);
  fs.mkdirSync(path.join(root, 'work', p.slug), { recursive: true });
  write(`work/${p.slug}/index.html`, html);
}

// ---- sitemap ----
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${SITE_URL}/</loc></url>\n${PROJECTS.map(p => `  <url><loc>${SITE_URL}/work/${p.slug}/</loc></url>`).join('\n')}\n</urlset>\n`);

// ---- redirects: old project.html?p=<slug> links keep working ----
const vercel = JSON.parse(read('vercel.json'));
vercel.trailingSlash = true;
vercel.redirects = [
  ...PROJECTS.map(p => ({ source: '/project.html', has: [{ type: 'query', key: 'p', value: p.slug }], destination: `/work/${p.slug}/`, permanent: true })),
  { source: '/project.html', destination: '/404.html', permanent: false },
];
write('vercel.json', JSON.stringify(vercel, null, 2) + '\n');
console.log(`pages: ${PROJECTS.map(p => `/work/${p.slug}/`).join(' ')}`);
