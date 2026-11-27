#!/usr/bin/env node
// Write an HTML page that shows several variants side by side, each in a desktop and a phone frame.
// Usage: node compare.mjs <out file>.html <label>=<url or path> [<label>=<url or path> ...]
// Paths are written relative to the output file, so open the page through a local server rooted at a folder
// that contains both (for example `python3 -m http.server` in the variants' parent folder).
import fs from 'node:fs';
import path from 'node:path';

const [out, ...pairs] = process.argv.slice(2);
if (!out || !pairs.length || pairs.some((p) => !p.includes('='))) {
  console.error('usage: node compare.mjs <out file>.html <label>=<url or path> [<label>=<url or path> ...]');
  process.exit(2);
}
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const outDir = path.dirname(path.resolve(out));
const variants = pairs.map((p) => {
  const i = p.indexOf('=');
  const label = p.slice(0, i);
  const target = p.slice(i + 1);
  const src = /^[a-z]+:\/\//i.test(target)
    ? target
    : path.relative(outDir, path.resolve(target)).split(path.sep).map(encodeURIComponent).join('/');
  return { label, src };
});

const cols = variants.map((v) => `
  <section>
    <h2>${esc(v.label)} <a href="${esc(v.src)}" target="_blank" rel="noopener">open</a></h2>
    <div class="frames">
      <div class="desk"><iframe src="${esc(v.src)}" title="${esc(v.label)} desktop" loading="lazy"></iframe></div>
      <div class="phone"><iframe src="${esc(v.src)}" title="${esc(v.label)} phone" loading="lazy"></iframe></div>
    </div>
  </section>`).join('');

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Variant comparison</title>
<style>
  :root { --bg: #f4f4f2; --fg: #1b1b1b; --line: #d0d0cc; }
  @media (prefers-color-scheme: dark) { :root { --bg: #161616; --fg: #ececec; --line: #3a3a3a; } }
  body { margin: 0; background: var(--bg); color: var(--fg); font: 14px/1.5 system-ui, sans-serif; }
  main { display: grid; grid-template-columns: repeat(${variants.length}, minmax(730px, 1fr)); gap: 24px;
         padding: 16px; overflow-x: auto; }
  h2 { font-size: 16px; margin: 0 0 8px; } h2 a { font-size: 12px; font-weight: 400; margin-left: 8px; color: inherit; }
  .frames { display: flex; gap: 12px; align-items: flex-start; }
  .frames > div { flex: none; }
  .desk { width: 1440px; height: 900px; transform: scale(.33); transform-origin: 0 0; margin: 0 -965px -603px 0; }
  .phone { width: 390px; height: 844px; transform: scale(.6); transform-origin: 0 0; margin: 0 -156px -338px 0; }
  iframe { width: 100%; height: 100%; border: 1px solid var(--line); background: #fff; }
</style></head>
<body><main>${cols}
</main></body></html>
`;
fs.writeFileSync(out, html);
console.log(`wrote ${out} (${variants.length} variants)`);
