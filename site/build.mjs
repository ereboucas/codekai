// Builds the site into site/dist from the exercise files. No dependencies: node site/build.mjs
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const site = import.meta.dirname;
const root = join(site, '..');
const dist = join(site, 'dist');
const REPO = 'https://github.com/ereboucas/codekai';

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function inline(text) {
  return escape(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/https?:\/\/[^\s)]+[^\s).,]/g, (url) => `<a href="${url}">${url}</a>`)
    .replace(/exercises? (\d+)/g, (m, n) => `<a href="#e${n.padStart(3, '0')}">${m}</a>`);
}

// Handles only what the exercises use: paragraphs, fences, "- " lists and _whole paragraph_ notes.
function markdown(source) {
  const html = [];
  let paragraph = [];
  let list = [];
  let fence = null;
  const flush = () => {
    if (paragraph.length) {
      const text = paragraph.join('\n').trim();
      const note = text.match(/^_([\s\S]+)_$/);
      html.push(note ? `<p class="note">${inline(note[1])}</p>` : `<p>${inline(text)}</p>`);
    }
    if (list.length) html.push(`<ul>${list.map((i) => `<li>${inline(i)}</li>`).join('')}</ul>`);
    paragraph = [];
    list = [];
  };
  for (const line of source.split(/\r?\n/)) {
    if (line.startsWith('```')) {
      if (fence) html.push(`<pre tabindex="0">${escape(fence.join('\n'))}</pre>`);
      else flush();
      fence = fence ? null : [];
    } else if (fence) fence.push(line);
    else if (!line.trim()) flush();
    else if (line.startsWith('- ')) {
      if (paragraph.length) flush();
      list.push(line.slice(2));
    } else {
      if (list.length) flush();
      paragraph.push(line);
    }
  }
  if (fence) throw new Error('Unclosed code block');
  flush();
  return html.join('\n');
}

// Draws the README banner as SVG, one rectangle per run of equal characters.
function logo(readme) {
  const rows = readme.split('\n').filter((l) => /[█░]/.test(l));
  const width = Math.max(...rows.map((r) => r.trimEnd().length));
  const rects = rows.flatMap((row, y) =>
    [...row.matchAll(/█+|░+/g)].map((m) =>
      `<rect class="${m[0][0] === '█' ? 'on' : 'shade'}" x="${m.index}" y="${y * 2}" width="${m[0].length}" height="2"/>`));
  return `<svg class="logo" viewBox="0 0 ${width} ${rows.length * 2}" shape-rendering="crispEdges" role="img" aria-label="CodeKAI">${rects.join('')}</svg>`;
}

const exercises = readdirSync(root).filter((f) => /^\d{3}-.+\.md$/.test(f)).sort().map((file) => ({
  file,
  id: file.slice(0, 3),
  name: file.slice(4, -3).replaceAll('-', ' '),
  body: markdown(readFileSync(join(root, file), 'utf8').replace(/^\d+\.\s*/, '')),
}));

const listed = new Set();
function exerciseList(from, to) {
  return exercises.filter((e) => e.id >= from && e.id <= to).map((e) => {
    listed.add(e.id);
    return `<details class="exercise" id="e${e.id}">
<summary><span class="num">${e.id}</span> ${escape(e.name)}</summary>
<div class="statement">${e.body}
<p class="source"><a href="${REPO}/blob/main/${e.file}">${e.file}</a></p></div>
</details>`;
  }).join('\n');
}

let page = readFileSync(join(site, 'index.html'), 'utf8');
const topics = [...page.matchAll(/<section id="([\w-]+)"[\s\S]*?<h2>(.*?)<\/h2>[\s\S]*?{{list (\d+)-(\d+)}}/g)];
const nav = topics.map(([, id, name, from, to]) =>
  `<li><a href="#${id}"><span class="num">${from}–${to}</span> ${name}</a></li>`).join('\n');

page = page
  .replace(/{{list (\d+)-(\d+)}}/g, (_, from, to) => exerciseList(from, to))
  .replace('{{nav}}', () => nav)
  .replace('{{logo}}', () => logo(readFileSync(join(root, 'README.md'), 'utf8')))
  .replaceAll('{{total}}', exercises.length);

const missing = exercises.filter((e) => !listed.has(e.id));
if (missing.length) {
  throw new Error(`Not in any topic: ${missing.map((e) => e.file).join(', ')}. Extend a {{list}} range in site/index.html.`);
}

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
writeFileSync(join(dist, 'index.html'), page);
for (const f of ['style.css', 'app.js', 'favicon.svg']) cpSync(join(site, f), join(dist, f));
console.log(`${exercises.length} exercises in ${topics.length} topics -> site/dist`);
