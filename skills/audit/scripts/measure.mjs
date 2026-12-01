#!/usr/bin/env node
// Measure a page at several widths: horizontal overflow, console errors, small tap targets,
// small text, low contrast, page length in screen heights, in-page links hidden under a fixed header,
// elements cut at the screen edge, blank scroll steps.
// It scrolls the page one screen at a time, measuring and screenshotting each step, so content that
// scroll-driven animation reveals is included. A last pass at the narrowest width screenshots the page
// with reduced motion and with JavaScript disabled.
// Usage: [PLAYWRIGHT_PATH=<dir>/node_modules/playwright] node measure.mjs <url> <out dir> [--widths 320,390,1440] [--app] [--gestures] [--travel] [--sensitivity "<selector>|<selector>"] [--cta "<selector>"] [--max-screens 25]
// --gestures: at a phone width with touch, run inertial swipes (fast flick, flick then reverse, slow scroll,
// down and up) and report reversals of direction and catches (stops that start moving again). Chromium only.
// Swipes start at the top and at 25%, 50% and 75% of the page. Only window scrolling is seen.
// --travel: on a touch phone at 390x844, scroll down one screen at a time and back up, and report positions
// whose screen differs by more than a tenth of its pixels between the two ways (saving both screenshots);
// shorten the viewport height alone to 744 at four points of the page and report scroll jumps, moves of the
// element at the screen's center and blank screens; load the page fresh with each in-page link's hash (up to
// 12) and screenshot the arrival. Resizing in the browser also resizes vh units, which the phone's bars do not,
// so centerElementMove is reported for reading with the screenshots, not judged.
// --sensitivity "<selector>|<selector>": on a touch phone at 390px, scroll the whole page in 40px steps, wait
// until the element settles, and report how far it moves on screen per step (largest moves first, with the
// scroll position), separately for each selector (the first element each selector matches). Steps where the
// element has no box (display: none) are skipped. This takes about (page height / 40) steps per selector.
// report.json is written after each phase, so an interrupted run keeps what it measured.
// The whole script measures window scrolling; it warns when the page seems to scroll inside a container.
// --cta "<selector>": at every width, check that the first visible element matching the selector (the main
// call to action) lies within the first screen at the top of the page; a warning, not a failure.
// --max-screens <n>: warn when the page is longer than n screen heights (default 25). Set it to the length
// expected for the page: a long sales page is long on purpose, a page visitors come back to is not.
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
    if (typeof saveReport === 'function') saveReport();
    process.exit(3);
  }
  await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
}

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const positional = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && ['--widths', '--sensitivity', '--cta', '--max-screens'].includes(args[i - 1])));
const [url, outDir] = positional;
if (!url || !outDir) {
  console.error('usage: [PLAYWRIGHT_PATH=<dir>/node_modules/playwright] node measure.mjs <url> <out dir> [--widths 320,390] [--app] [--gestures] [--travel] [--sensitivity "<selector>|<selector>"] [--cta "<selector>"] [--max-screens 25]');
  process.exit(2);
}
// Playwright is looked up in PLAYWRIGHT_PATH when it is set; otherwise from the current folder, then from
// this script's folder (each including the folders above it).
const pwPath = process.env.PLAYWRIGHT_PATH;
let chromium;
const lookups = pwPath
  ? [() => createRequire(import.meta.url)(path.resolve(process.cwd(), pwPath))]
  : [() => createRequire(path.join(process.cwd(), 'noop.js'))('playwright'), () => createRequire(import.meta.url)('playwright')];
for (const load of lookups) {
  try { ({ chromium } = load()); break; } catch (e) { /* try the next place */ }
}
if (!chromium) {
  console.error(`Playwright not found (${pwPath || 'from the current folder or this script'}). Run from a folder with Playwright installed, or set PLAYWRIGHT_PATH to <dir>/node_modules/playwright.`);
  process.exit(2);
}
const widths = (opt('--widths') || '320,360,390,768,1024,1280,1440').split(',').map(Number);
const appMode = flag('--app');
const maxScreens = flag('--max-screens') ? Number(opt('--max-screens')) : 25;
if (!(maxScreens > 0)) {
  console.error('--max-screens takes a positive number of screen heights');
  process.exit(2);
}
const gestures = flag('--gestures');
const travel = flag('--travel');
const sensitivitySel = opt('--sensitivity');
const ctaSel = opt('--cta');
fs.mkdirSync(outDir, { recursive: true });
if (fs.readdirSync(outDir).some((f) => /^(w\d+-s\d+|reduced-motion-|no-js-|travel-).*\.png$/.test(f))) {
  console.error(`warning: ${outDir} already holds screenshots from an earlier run; use a new folder per run so old screenshots are not mistaken for new ones`);
}
let saveReport;

// Runs inside the page: where an in-page link's target is, found the way the browser finds it (the id
// decoded from the hash, then an <a name>). Returns its top on screen, 'top' for "#top" without such an
// element, or null when there is no target.
function targetTop(h) {
  let id = h.slice(1);
  try { id = decodeURIComponent(id); } catch { /* keep it as written */ }
  const el = document.getElementById(id) || document.querySelector(`a[name="${CSS.escape(id)}"]`);
  if (el) return el.getBoundingClientRect().top;
  return id.toLowerCase() === 'top' ? 'top' : null;
}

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
    const b = el.getBoundingClientRect();
    // A header, not a full-screen fixed background or canvas: it covers less than a third of the screen.
    return (s.position === 'fixed' || s.position === 'sticky') && b.top <= 0 + 1 && b.height < window.innerHeight / 3 && visible(el);
  }).reduce((h, el) => Math.max(h, el.getBoundingClientRect().bottom), 0);

  const anchors = [...document.querySelectorAll('a[href^="#"]')]
    .map((a) => a.getAttribute('href')).filter((h) => h.length > 1 && !/^#[!/]/.test(h)) // not hash routes
    .filter((h, i, all) => all.indexOf(h) === i);

  // Elements visibly cut at the left or right edge of the screen (inside clipped, pinned stages the page
  // width does not change, so overflowPx misses them).
  const cutAtEdge = [];
  const cutEls = [];
  const vw = window.innerWidth, vh = window.innerHeight;
  const opaque = (el) => { let o = 1; for (let n = el; n; n = n.parentElement) o *= Number(getComputedStyle(n).opacity); return o > 0.05; };
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0 || r.bottom <= 0 || r.top >= vh) continue;
    const partly = (r.left < -1 && r.right > 0) || (r.right > vw + 1 && r.left < vw);
    if (!partly || r.width > vw * 3) continue;
    if (!visible(el) || !opaque(el)) continue;
    if (el.closest('[aria-hidden=true]')) continue;
    if (cutEls.some((c) => c.contains(el))) continue; // one entry per cut element, not per child
    cutEls.push(el);
    cutAtEdge.push(`${label(el)} ${Math.round(r.left)}..${Math.round(r.right)}`);
    if (cutAtEdge.length >= 20) break;
  }
  // Is anything visible on this screen? (text, image, svg, canvas, video in the viewport, not transparent)
  let shown = 0;
  const inFixed = (el) => { for (let n = el; n; n = n.parentElement) if (getComputedStyle(n).position === 'fixed') return true; return false; };
  for (const el of document.querySelectorAll('img, svg, canvas, video, h1, h2, h3, h4, p, li, a, button, span, td, dt, dd')) {
    const r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4 || r.bottom <= 0 || r.top >= vh || r.right <= 0 || r.left >= vw) continue;
    if (!visible(el) || !opaque(el) || inFixed(el)) continue; // a fixed header does not count as content
    if (['IMG', 'SVG', 'svg', 'CANVAS', 'VIDEO'].includes(el.tagName) || (el.innerText || '').trim()) { shown++; if (shown > 2) break; }
  }
  // A page that scrolls inside a container: the window barely scrolls, but some element does.
  const innerScroller = doc.scrollHeight <= window.innerHeight * 1.1 &&
    [...document.querySelectorAll('body *')].some((el) => el.scrollHeight > el.clientHeight * 1.5 && /(auto|scroll)/.test(getComputedStyle(el).overflowY));
  return {
    overflowPx, cutAtEdge, blank: shown === 0, innerScroller,
    pageHeights: +(doc.scrollHeight / window.innerHeight).toFixed(1),
    smallTargets, smallText, lowContrast, contrastSkipped, fixedTop, anchors,
  };
}

const browser = await chromium.launch();
const report = { url, widths: {} };
saveReport = () => fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 2));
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
  // Main call to action: is it on the first screen at the top of the page?
  let ctaInFirstScreen = null;
  if (ctaSel) {
    ctaInFirstScreen = await page.evaluate(([sel, vh]) => {
      let els;
      try { els = [...document.querySelectorAll(sel)]; } catch { return 'invalid selector'; }
      const el = els.find((e) => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0; });
      if (!el) return 'not found';
      return el.getBoundingClientRect().bottom + window.scrollY <= vh;
    }, [ctaSel, height]);
  }

  // In-page links: jump to each target and check it is not hidden under a fixed header.
  const hiddenAnchors = [];
  for (const href of r.anchors) {
    await page.evaluate((h) => { location.hash = ''; location.hash = h; }, href);
    await page.waitForTimeout(300);
    const after = await page.evaluate(targetTop, href);
    if (after === null) hiddenAnchors.push(`${href} (no target)`);
    else if (after !== 'top' && (after < r.fixedTop - 1 || after > height)) hiddenAnchors.push(`${href} lands at ${Math.round(after)}px`);
  }
  // Scroll one screen at a time: screenshot each step and add what each step reveals.
  const union = (a, b) => [...new Set([...a, ...b])];
  const steps = appMode ? 1 : Math.min(Math.ceil(r.pageHeights), 120);
  const shots = [];
  const blankSteps = [];
  for (let i = 0; i < steps; i++) {
    await page.evaluate((y) => window.scrollTo(0, y), i * height);
    await page.waitForTimeout(i === 0 ? 100 : 600);
    const name = `w${width}-s${String(i).padStart(2, '0')}.png`;
    await page.screenshot({ path: path.join(outDir, name) });
    shots.push(name);
    const more = i === 0 ? r : await page.evaluate(inspect);
    if (more.blank) blankSteps.push(name);
    if (i > 0) {
      r.cutAtEdge = union(r.cutAtEdge, more.cutAtEdge).slice(0, 40);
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
    contrastSkipped: r.contrastSkipped, hiddenAnchors, cutAtEdge: r.cutAtEdge, blankSteps, screenshots: shots,
    scrollStepsCovered: `${steps} of ${Math.ceil(r.pageHeights)}`, innerScroller: r.innerScroller,
    ...(ctaSel ? { ctaInFirstScreen } : {}),
  };
  report.widths[width] = entry;
  if (r.overflowPx > 0 || errors.length) failed = true;
  const warn = [];
  if (r.innerScroller) warn.push('the page scrolls inside a container: scroll steps, gestures and sensitivity do not apply');
  if (!appMode && r.pageHeights > maxScreens) warn.push(`page ${r.pageHeights} screens long`);
  if (r.smallTargets.length) warn.push(`${r.smallTargets.length} small targets`);
  if (r.smallText.length) warn.push(`${r.smallText.length} small text`);
  if (r.lowContrast.length) warn.push(`${r.lowContrast.length} low contrast`);
  if (r.contrastSkipped) warn.push(`${r.contrastSkipped} text over images/gradients not checked`);
  if (hiddenAnchors.length) warn.push(`${hiddenAnchors.length} anchors off`);
  if (r.cutAtEdge.length) warn.push(`${r.cutAtEdge.length} elements cut at the edge`);
  if (blankSteps.length) warn.push(`${blankSteps.length} blank screens`);
  if (ctaSel && ctaInFirstScreen !== true) warn.push(`call to action ${ctaInFirstScreen === false ? 'below the first screen' : ctaInFirstScreen}`);
  console.log(`${width}px: overflow ${r.overflowPx}px, errors ${errors.length}${warn.length ? ' | ' + warn.join(', ') : ''}`);
  await page.close();
  saveReport();
}
// Inertial swipes on a touch phone: look for reversals of direction and catches.
if (gestures) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  await load(page, url);
  await page.waitForTimeout(500);
  const cdp = await ctx.newCDPSession(page);
  await page.evaluate(() => {
    window.__ys = [];
    const rec = () => { window.__ys.push(window.scrollY); requestAnimationFrame(rec); };
    requestAnimationFrame(rec);
  });
  const swipe = (dy, speed) => cdp.send('Input.synthesizeScrollGesture', {
    x: 195, y: 500, yDistance: dy, speed, gestureSourceType: 'touch', preventFling: false,
  });
  const patterns = [
    ['fast flick down', [[-700, 3000]]],
    ['flick down then reverse', [[-700, 3000], [400, 3000]]],
    ['slow scroll down', [[-300, 300]]],
    ['fast flick up', [[700, 3000]]],
    ['slow scroll up', [[300, 300]]],
  ];
  const results = [];
  const total = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  for (const [name, moves] of patterns) {
    for (const at of [0, 0.25, 0.5, 0.75]) {
      await page.evaluate((y) => window.scrollTo(0, y), Math.round(total * at));
      await page.waitForTimeout(400);
      await page.evaluate(() => { window.__ys.length = 0; });
      let from = 0;
      for (let m = 0; m < moves.length; m++) {
        if (m === moves.length - 1) from = await page.evaluate(() => window.__ys.length);
        await swipe(moves[m][0], moves[m][1]);
      }
      await page.waitForTimeout(1500);
      // Judge only from the start of the last move: earlier moves and the pause after them are intended.
      const ys = await page.evaluate((f) => window.__ys.slice(Math.max(0, f - 1)), from);
      // The intended direction is that of the last move (scroll position grows when yDistance < 0).
      const dir = moves[moves.length - 1][0] < 0 ? 1 : -1;
      let reversals = 0, catches = 0, still = 0, lastMove = 0, started = false;
      for (let i = 1; i < ys.length; i++) {
        const d = ys[i] - ys[i - 1];
        if (Math.abs(d) < 0.5) { still++; continue; }
        // Momentum left from an earlier move may still run the other way when this move starts; count
        // reversals only once the scroll has moved in the intended direction.
        if (Math.sign(d) === dir) started = true;
        if (started && Math.sign(d) === -dir && Math.abs(d) > 2) reversals++;
        if (still >= 6 && lastMove) catches++;
        still = 0; lastMove = i;
      }
      results.push({ pattern: name, at: `${at * 100}%`, startY: Math.round(ys[0] ?? 0), endY: Math.round(ys.at(-1) ?? 0), reversals, catches });
    }
  }
  const bad = results.filter((x) => x.reversals || x.catches);
  report.gestures = { width: 390, results };
  console.log(`gestures at 390px: ${results.length} swipes, ${bad.length} with a reversal or catch`);
  await ctx.close();
  saveReport();
}

// Sensitivity: how far the main element moves per small scroll.
if (sensitivitySel) {
  report.sensitivity = { width: 390, stepPx: 40, selectors: {} };
  for (const sel of sensitivitySel.split('|').map((x) => x.trim()).filter(Boolean)) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  await load(page, url);
  await page.waitForTimeout(500);
  const total = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  const pos = (sel) => {
    const els = [...document.querySelectorAll(sel)];
    if (!els.length) return null;
    const r = els[0].getBoundingClientRect();
    if (r.width === 0 && r.height === 0) return 'hidden';
    return [r.left + r.width / 2, r.top + r.height / 2, r.width];
  };
  const moves = [];
  let prev = await page.evaluate(pos, sel);
  const found = prev !== null;
  if (!found) { console.error(`--sensitivity: no element matches ${sel}`); }
  if (prev === 'hidden') prev = undefined;
  for (let y = 40; found && y <= total; y += 40) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    // Wait until the element settles (a lagging scrub keeps moving after the scroll), up to 2s.
    let cur = await page.evaluate(pos, sel);
    for (let t = 0; t < 40; t++) {
      await page.waitForTimeout(50);
      const next = await page.evaluate(pos, sel);
      if (!Array.isArray(next) || !Array.isArray(cur) || (Math.abs(next[0] - cur[0]) < 0.5 && Math.abs(next[1] - cur[1]) < 0.5 && Math.abs(next[2] - cur[2]) < 0.5)) { cur = next; break; }
      cur = next;
    }
    if (cur === null) break;
    if (!Array.isArray(cur) || !Array.isArray(prev)) { prev = Array.isArray(cur) ? cur : undefined; continue; } // hidden: skip
    // Movement on screen: an element that simply scrolls with the page moves 40px; a pinned, still one 0.
    const dx = cur[0] - prev[0], dy = cur[1] - prev[1], dw = cur[2] - prev[2];
    moves.push({ scrollY: y, move: Math.round(Math.hypot(dx, dy) + Math.abs(dw) / 2) });
    prev = cur;
  }
  moves.sort((a, b) => b.move - a.move);
  const tooSharp = moves.filter((m) => m.move > 844 / 2);
  report.sensitivity.selectors[sel] = { found, largest: moves.slice(0, 10), overHalfScreen: tooSharp.length };
  console.log(`sensitivity of ${sel}: largest move ${moves[0]?.move ?? 0}px on screen per 40px scroll, ${tooSharp.length} steps over half the screen`);
  await ctx.close();
  saveReport();
  }
}

// Direction of travel and arrival, on a touch phone: the same position reached scrolling down and back up,
// a change of the viewport height alone, and arrival at each in-page link target by a fresh load.
if (travel) {
  const tw = 390, th = 844, shorter = 744;
  const ctx = await browser.newContext({ viewport: { width: tw, height: th }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  const cmp = await ctx.newPage();
  // Share of pixels that differ clearly between two screenshots, compared at a quarter of their size.
  const differ = (a, b) => cmp.evaluate(async ([a, b]) => {
    const img = (s) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = `data:image/png;base64,${s}`; });
    const [ia, ib] = await Promise.all([img(a), img(b)]);
    const w = Math.max(1, Math.round(ia.width / 4)), h = Math.max(1, Math.round(ia.height / 4));
    const px = (i) => { const c = new OffscreenCanvas(w, h); const x = c.getContext('2d'); x.drawImage(i, 0, 0, w, h); return x.getImageData(0, 0, w, h).data; };
    const [da, db] = [px(ia), px(ib)];
    let n = 0;
    for (let k = 0; k < da.length; k += 4) {
      if (Math.abs(da[k] - db[k]) + Math.abs(da[k + 1] - db[k + 1]) + Math.abs(da[k + 2] - db[k + 2]) > 96) n++;
    }
    return n / (w * h);
  }, [a.toString('base64'), b.toString('base64')]);
  await load(page, url);
  await page.waitForTimeout(500);
  const total = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  const positions = [];
  for (let y = 0; y <= total && positions.length < 60; y += th) positions.push(y);

  // Down, then back up through the same positions.
  const down = [];
  for (const y of positions) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(600);
    down.push(await page.screenshot());
  }
  const upDiffers = [];
  for (let i = positions.length - 2; i >= 0; i--) { // the up pass starts where the down pass ended
    await page.evaluate((v) => window.scrollTo(0, v), positions[i]);
    await page.waitForTimeout(600);
    const up = await page.screenshot();
    const share = await differ(down[i], up);
    if (share > 0.1) {
      const n = String(i).padStart(2, '0');
      fs.writeFileSync(path.join(outDir, `travel-down-s${n}.png`), down[i]);
      fs.writeFileSync(path.join(outDir, `travel-up-s${n}.png`), up);
      upDiffers.push({ scrollY: positions[i], differingShare: +share.toFixed(2), screenshots: [`travel-down-s${n}.png`, `travel-up-s${n}.png`] });
    }
  }

  // Height alone changes, as when the phone's bars appear: the screen should not jump or go blank.
  const heightChange = [];
  for (const at of [0, 0.25, 0.5, 0.75]) {
    await page.setViewportSize({ width: tw, height: th });
    await page.waitForTimeout(600);
    await page.evaluate((v) => window.scrollTo(0, v), Math.round(total * at));
    await page.waitForTimeout(600);
    const before = await page.evaluate(() => {
      const el = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2);
      window.__probe = el;
      return { y: window.scrollY, docH: document.documentElement.scrollHeight, top: el ? el.getBoundingClientRect().top : null };
    });
    await page.setViewportSize({ width: tw, height: shorter });
    await page.waitForTimeout(800);
    const after = await page.evaluate(() => ({
      y: window.scrollY, docH: document.documentElement.scrollHeight, maxY: document.documentElement.scrollHeight - window.innerHeight,
      top: window.__probe && window.__probe.isConnected ? window.__probe.getBoundingClientRect().top : null,
    }));
    const blank = (await page.evaluate(inspect)).blank;
    const n = `travel-height-${at * 100}.png`;
    await page.screenshot({ path: path.join(outDir, n) });
    heightChange.push({
      at: `${at * 100}%`, scrollYBefore: Math.round(before.y), scrollYAfter: Math.round(after.y),
      // The browser keeps the scroll position on a resize, clamped to the new end of the page; any other
      // change was made by the page's own script.
      scrollMovedByPage: Math.abs(after.y - Math.min(before.y, Math.max(0, after.maxY))) > 1,
      pageHeightBefore: before.docH, pageHeightAfter: after.docH,
      centerElementMove: before.top === null || after.top === null ? null : Math.round(after.top - before.top),
      blank, screenshot: n,
    });
  }
  await page.setViewportSize({ width: tw, height: th });
  await page.waitForTimeout(600);

  // Arrival by a fresh load of the page with each in-page link's hash.
  const anchors = (await page.evaluate(inspect)).anchors.slice(0, 12);
  const arrival = [];
  for (let i = 0; i < anchors.length; i++) {
    const target = new URL(url);
    target.hash = anchors[i];
    try {
      await page.goto('about:blank'); // a fresh load, not a jump within the same document
      await page.goto(target.href, { waitUntil: 'load', timeout: 45000 });
      await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
    } catch (e) {
      arrival.push({ hash: anchors[i], error: e.message.split('\n')[0] });
      continue;
    }
    await page.waitForTimeout(1000);
    const r = await page.evaluate(inspect);
    const top = await page.evaluate(targetTop, anchors[i]);
    const n = `travel-arrival-${String(i).padStart(2, '0')}.png`;
    await page.screenshot({ path: path.join(outDir, n) });
    const missing = top === null;
    // Off target: the target is under a fixed header or outside the screen.
    const offTarget = !missing && top !== 'top' && (top < r.fixedTop - 1 || top > th);
    arrival.push({ hash: anchors[i], targetTop: typeof top === 'number' ? Math.round(top) : top, missing, offTarget, blank: r.blank, screenshot: n });
  }

  const jumps = heightChange.filter((x) => x.blank || x.scrollMovedByPage);
  const badArrival = arrival.filter((x) => x.error || x.missing || x.offTarget || x.blank);
  report.travel = {
    width: tw, height: th, shorterHeight: shorter, positions: positions.length, upCompared: Math.max(0, positions.length - 1), upDiffers, heightChange, arrival,
    counts: { upDiffers: upDiffers.length, heightJumpsOrBlank: jumps.length, arrivalsBad: badArrival.length },
  };
  console.log(`travel at ${tw}px: ${upDiffers.length} of ${Math.max(0, positions.length - 1)} positions differ scrolling up, ${jumps.length} of ${heightChange.length} height changes jump or go blank, ${badArrival.length} of ${arrival.length} arrivals missing, off target, blank or failed to load`);
  await ctx.close();
  saveReport();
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
  const steps = appMode ? 1 : Math.min(Math.ceil(heights), 120);
  const shots = [];
  for (let i = 0; i < steps; i++) {
    await page.evaluate((y) => window.scrollTo(0, y), i * fh);
    await page.waitForTimeout(150);
    const name = `${mode}-w${fw}-s${String(i).padStart(2, '0')}.png`;
    await page.screenshot({ path: path.join(outDir, name) });
    shots.push(name);
  }
  report.fallback[mode] = { width: fw, pageHeights: +heights.toFixed(1), stepsCovered: `${steps} of ${Math.ceil(heights)}`, screenshots: shots };
  console.log(`${mode} at ${fw}px: ${shots.length} screenshots`);
  await ctx.close();
}
await browser.close();
saveReport();
console.log(`report: ${path.join(outDir, 'report.json')}`);
process.exit(failed ? 1 : 0);
