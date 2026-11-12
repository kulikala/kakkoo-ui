---
name: audit
description: Review a built landing page or marketing website (LP/HP), given as a file, a local server or a URL - for signs that it looks machine-made or like a template, for copy that strays from its source, and for the risks a bold page brings (page length, in-page links, narrow screens, drift from the brief). Measures with a bundled Playwright script and returns findings with locations. Use after building or strengthening an LP/HP, or when asked whether a page looks AI-made. For app screens, use app-ui, whose review keeps restraint rules.
---

# Audit an LP/HP

The audit finds what keeps a page from impact and what boldness may have broken. It reports first and
fixes only when the caller asked for fixes, because some findings (copy, brand) are the caller's to decide.

## 1. Measure

Run the plugin's measuring script against the page:

```bash
PLAYWRIGHT_PATH=<folder>/node_modules/playwright node <plugin root>/scripts/measure.mjs <url> <out dir>
```

`<plugin root>` is the folder that holds `.claude-plugin/`, two levels above this skill's folder.

Playwright is not bundled. Use one the project already has, or install it in a scratch folder
(`npm i playwright && npx playwright install chromium`) and pass that folder; do not install it globally
without the caller's agreement. A local HTML file is served or opened as a `file://` URL.

The script writes `report.json` and screenshots to the output folder and prints a summary. It measures, at
widths 320, 360, 390, 768, 1024, 1280 and 1440: horizontal overflow, console errors, tap targets under 44px,
text under 14px, low text contrast (approximate, against the nearest opaque background), the page length in
screen heights, and in-page links whose target lands hidden under a fixed header. Exit code 1 means a
failure (overflow or a console error); the other items are warnings to judge.

When the script cannot run, check the same items by looking at screenshots and the code, and say in the
result that the measurements were not taken.

## 2. Look

Read the screenshots and the page's copy against `references/ai-look-signs.md`. Write each finding as
"sign - place". Then apply the swap test: replace the product name with a competitor's in your head; any
headline, scene or picture that still works is a template finding.

## 3. Check the copy

When a copy source (approved copy, an earlier version, a brief) exists, compare the page's copy with it:
changed meanings, invented claims (numbers, customers, testimonials, prices), banned words from the project's
copy rules, and places where copy was cut to fit a scene.

## 4. Review the risks of boldness

For a page with pinned scenes, scroll-driven motion or large type:

- **Page length and scroll positions**: very long pages (dozens of screen heights) make in-page links land at
  the wrong place and scrolling on phones heavy.
- **Narrow screens**: text and pictures overlapping or shrinking inside pinned stages at 320-390px.
- **Reduced motion and failed scripts**: with `prefers-reduced-motion` or the animation library blocked, the
  whole content is still readable.
- **Drift from the brief**: patterns the brief banned, brand rules, and type sizes against the technical rules.

## 5. Report

Return the findings grouped as failures (must fix), risks of boldness, AI-look and template signs, and copy,
each with its place and the measured value or screenshot. Give a one-line verdict first: whether the page has
impact, and whether anything blocks release. Do not suggest toning the page down to fix an AI-look sign;
replace the sign with something that belongs to this product instead.
