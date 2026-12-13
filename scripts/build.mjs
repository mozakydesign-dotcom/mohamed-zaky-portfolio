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
index = replaceBlock(index, 'stats', `\n      <div class="stats" id="stats">\n${statHTML}\n      </div>\n      `);
index = replaceBlock(index, 'workCount', `${pad(Math.min(FEATURED, PROJECTS.length))} projects`);
index = replaceBlock(index, 'indexCount', `${pad(PROJECTS.length)} projects`);
write('index.html', index);

console.log(`stats: ${stats.map(s => `${s.prefix || ''}${s.value}${s.suffix || ''}`).join(' · ')}`);
console.log(`counts: selected ${Math.min(FEATURED, PROJECTS.length)}, all ${PROJECTS.length}`);
