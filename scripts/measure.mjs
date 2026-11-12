#!/usr/bin/env node
// Measure a page at several widths: horizontal overflow, console errors, small tap targets,
// small text, low contrast, page length in screen heights, in-page links hidden under a fixed header.
// It scrolls the page one screen at a time, measuring and screenshotting each step, so content that
// scroll-driven animation reveals is included. A last pass at the narrowest width screenshots the page
// with reduced motion and with JavaScript disabled.
// Usage: PLAYWRIGHT_PATH=<dir>/node_modules/playwright node measure.mjs <url> <out dir> [--widths 320,390,1440] [--app]
// --app: app UI mode (no page-length warning, no scroll screenshots beyond the first screen).
// Exit codes: 0 pass; 1 horizontal overflow or a console error at some width; 2 wrong usage or Playwright
// not found; 3 the page failed to load.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

// Load the page; wait for network idle only briefly (beacons, video or sockets may never go idle).
async function load(page, url) {
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 45000 });
  } catch (e) {
    console.error(`page failed to load: ${url} (${e.message.split('\n')[0]})`);
    process.exit(3);
  }
  await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
}

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const positional = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1] === '--widths'));
const [url, outDir] = positional;
if (!url || !outDir) {
  console.error('usage: PLAYWRIGHT_PATH=<dir>/node_modules/playwright node measure.mjs <url> <out dir> [--widths 320,390] [--app]');
  process.exit(2);
}
const pwPath = process.env.PLAYWRIGHT_PATH;
let chromium;
try {
  const require = createRequire(import.meta.url);
  ({ chromium } = require(pwPath ? path.resolve(process.cwd(), pwPath) : 'playwright'));
} catch (e) {
  console.error(`Playwright not found (${pwPath || 'playwright'}). Set PLAYWRIGHT_PATH to <dir>/node_modules/playwright.`);
  process.exit(2);
}
const widths = (opt('--widths') || '320,360,390,768,1024,1280,1440').split(',').map(Number);
const appMode = flag('--app');
fs.mkdirSync(outDir, { recursive: true });

// Runs inside the page.
function inspect() {
  const parse = (c) => {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  const lum = ({ r, g, b }) => {
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const bgOf = (el) => {
    for (let n = el; n; n = n.parentElement) {
      const c = parse(getComputedStyle(n).backgroundColor);
      if (c && c.a >= 0.99) return c;
      if (getComputedStyle(n).backgroundImage !== 'none') return null; // image or gradient: cannot judge
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  };
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) > 0;
  };
  const label = (el) => {
    const t = (el.innerText || el.getAttribute('aria-label') || el.getAttribute('alt') || '').trim().replace(/\s+/g, ' ');
    return `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''} "${t.slice(0, 40)}"`;
  };
  const doc = document.documentElement;
  const overflowPx = Math.max(doc.scrollWidth, document.body.scrollWidth) - window.innerWidth;

  const smallTargets = [];
  for (const el of document.querySelectorAll('a[href], button, input, select, textarea, [role=button], [onclick]')) {
    if (!visible(el)) continue;
    const r = el.getBoundingClientRect();
    if (el.tagName === 'A' && getComputedStyle(el).display === 'inline' && el.closest('p, li')) continue; // links inside running text
    if (r.width < 44 || r.height < 44) smallTargets.push(`${label(el)} ${Math.round(r.width)}x${Math.round(r.height)}`);
  }

  const smallText = [];
  const lowContrast = [];
  let contrastSkipped = 0;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  while (walker.nextNode()) {
    const el = walker.currentNode.parentElement;
    if (!el || seen.has(el) || !walker.currentNode.textContent.trim() || !visible(el)) continue;
    seen.add(el);
    const s = getComputedStyle(el);
    const size = parseFloat(s.fontSize);
    if (size < 14) smallText.push(`${label(el)} ${size}px`);
    const fg = parse(s.color);
    const bg = bgOf(el);
    if (fg && !bg) contrastSkipped++;
    if (fg && bg) {
      const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x);
      const ratio = (a + 0.05) / (b + 0.05);
      const large = size >= 24 || (size >= 18.66 && Number(s.fontWeight) >= 700);
      if (ratio < (large ? 3 : 4.5)) lowContrast.push(`${label(el)} ${ratio.toFixed(2)}:1`);
    }
  }

  const fixedTop = [...document.querySelectorAll('body *')].filter((el) => {
    const s = getComputedStyle(el);
    return (s.position === 'fixed' || s.position === 'sticky') && el.getBoundingClientRect().top <= 0 + 1 && visible(el);
  }).reduce((h, el) => Math.max(h, el.getBoundingClientRect().bottom), 0);

  const anchors = [...document.querySelectorAll('a[href^="#"]')]
    .map((a) => a.getAttribute('href')).filter((h) => h.length > 1)
    .filter((h, i, all) => all.indexOf(h) === i);

  return {
    overflowPx,
    pageHeights: +(doc.scrollHeight / window.innerHeight).toFixed(1),
    smallTargets, smallText, lowContrast, contrastSkipped, fixedTop, anchors,
  };
}

const browser = await chromium.launch();
const report = { url, widths: {} };
let failed = false;
for (const width of widths) {
  const height = width < 768 ? 844 : 800;
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  await load(page, url);
  await page.waitForTimeout(500);
  const r = await page.evaluate(inspect);

  // In-page links: jump to each target and check it is not hidden under a fixed header.
  const hiddenAnchors = [];
  for (const href of r.anchors) {
    const top = await page.evaluate((h) => {
      let el;
      try { el = document.querySelector(h); } catch { return null; }
      if (!el) return 'missing';
      location.hash = '';
      location.hash = h;
      return el.getBoundingClientRect().top;
    }, href);
    await page.waitForTimeout(300);
    const after = await page.evaluate((h) => { try { const el = document.querySelector(h); return el ? el.getBoundingClientRect().top : null; } catch { return null; } }, href);
    if (top === 'missing') hiddenAnchors.push(`${href} (no target)`);
    else if (after !== null && (after < r.fixedTop - 1 || after > height)) hiddenAnchors.push(`${href} lands at ${Math.round(after)}px`);
  }
  // Scroll one screen at a time: screenshot each step and add what each step reveals.
  const union = (a, b) => [...new Set([...a, ...b])];
  const steps = appMode ? 1 : Math.min(Math.ceil(r.pageHeights), 60);
  const shots = [];
  for (let i = 0; i < steps; i++) {
    await page.evaluate((y) => window.scrollTo(0, y), i * height);
    await page.waitForTimeout(i === 0 ? 100 : 600);
    const name = `w${width}-s${String(i).padStart(2, '0')}.png`;
    await page.screenshot({ path: path.join(outDir, name) });
    shots.push(name);
    if (i > 0) {
      const more = await page.evaluate(inspect);
      r.smallTargets = union(r.smallTargets, more.smallTargets);
      r.smallText = union(r.smallText, more.smallText);
      r.lowContrast = union(r.lowContrast, more.lowContrast);
      r.contrastSkipped = Math.max(r.contrastSkipped, more.contrastSkipped);
      r.overflowPx = Math.max(r.overflowPx, more.overflowPx);
    }
  }

  const entry = {
    overflowPx: r.overflowPx, consoleErrors: errors, pageHeights: r.pageHeights,
    smallTargets: r.smallTargets, smallText: r.smallText, lowContrast: r.lowContrast,
    contrastSkipped: r.contrastSkipped, hiddenAnchors, screenshots: shots,
  };
  report.widths[width] = entry;
  if (r.overflowPx > 0 || errors.length) failed = true;
  const warn = [];
  if (!appMode && r.pageHeights > 25) warn.push(`page ${r.pageHeights} screens long`);
  if (r.smallTargets.length) warn.push(`${r.smallTargets.length} small targets`);
  if (r.smallText.length) warn.push(`${r.smallText.length} small text`);
  if (r.lowContrast.length) warn.push(`${r.lowContrast.length} low contrast`);
  if (r.contrastSkipped) warn.push(`${r.contrastSkipped} text over images/gradients not checked`);
  if (hiddenAnchors.length) warn.push(`${hiddenAnchors.length} anchors off`);
  console.log(`${width}px: overflow ${r.overflowPx}px, errors ${errors.length}${warn.length ? ' | ' + warn.join(', ') : ''}`);
  await page.close();
}
// Fallback pass at the narrowest width: reduced motion, then JavaScript disabled.
const fw = Math.min(...widths);
const fh = fw < 768 ? 844 : 800;
report.fallback = {};
for (const [mode, opts] of [['reduced-motion', { reducedMotion: 'reduce' }], ['no-js', { javaScriptEnabled: false }]]) {
  const ctx = await browser.newContext({ viewport: { width: fw, height: fh }, ...opts });
  const page = await ctx.newPage();
  await load(page, url);
  await page.waitForTimeout(300);
  const heights = await page.evaluate(() => document.documentElement.scrollHeight / window.innerHeight);
  const steps = appMode ? 1 : Math.min(Math.ceil(heights), 60);
  const shots = [];
  for (let i = 0; i < steps; i++) {
    await page.evaluate((y) => window.scrollTo(0, y), i * fh);
    await page.waitForTimeout(150);
    const name = `${mode}-w${fw}-s${String(i).padStart(2, '0')}.png`;
    await page.screenshot({ path: path.join(outDir, name) });
    shots.push(name);
  }
  report.fallback[mode] = { width: fw, pageHeights: +heights.toFixed(1), screenshots: shots };
  console.log(`${mode} at ${fw}px: ${shots.length} screenshots`);
  await ctx.close();
}
await browser.close();
fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 2));
console.log(`report: ${path.join(outDir, 'report.json')}`);
process.exit(failed ? 1 : 0);
