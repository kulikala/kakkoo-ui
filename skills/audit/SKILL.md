---
name: audit
description: Review a built website or website page (a landing page, a product, corporate, brand or careers site and the like), given as a file, a local server or a URL - for signs that it looks machine-made or like a template, for copy that strays from its source, and for the risks a bold page brings (page length, in-page links, narrow screens, drift from the brief). Measures with its bundled script (Playwright itself is not bundled) and returns findings with locations. Use after building or strengthening a website, or when asked whether a page looks AI-made. For app screens, use app-ui, whose review keeps restraint rules.
---

# Audit a website

The audit finds what keeps a page from impact and what boldness may have broken. Run on someone else's page,
it reports and fixes only when the caller asked for fixes, because some findings (copy, brand) are the
caller's to decide. Run by the agent that built the page (from `direction` or `bolder`), that agent fixes the
failures, risks and AI-look signs itself and reports only the copy and brand findings it cannot settle. Run
by an orchestrator on a page a design subagent built (from `brief`), the orchestrator sends the findings back
to that designer to fix, as `brief` section 7 says (for direction variants, to whoever the skill `variants`
assigns). Run during a feedback round (from `refine`), the agent
doing the round fixes the findings, whoever built the page, except copy and brand findings the client
has to decide. When you fix the page yourself and the skill `modern-web-guidance` is available, use it before
changing HTML, CSS or client-side JavaScript; the findings decide what changes.

## 1. Measure

Run the measuring script in this skill's folder against the page:

```bash
node <this skill's folder>/scripts/measure.mjs <url> <out dir>
```

Playwright is not bundled. The script finds it from the current folder, or from the folder named by
`PLAYWRIGHT_PATH` (`<folder>/node_modules/playwright`, absolute or relative to the current folder). Use one
the project already has, or install it with Chromium in a scratch folder and run from there or point `PLAYWRIGHT_PATH` at it; do not install it globally without the
caller's agreement. A local HTML file is served or opened as a `file://` URL. For a site, run the script on each page in
scope, or at least on each distinct page type. The page-length warning fires above a default length;
pass `--max-screens <n>` with the length expected for the page. Take it from the brief or the direction when
one recorded it (the skill `kakkoo-ui`, `references/site-kind.md`, section 1); otherwise judge it from the
page's role, so a page long on purpose is not flagged.

`--widths 360,1280`
limits the widths. `--gestures` adds a stability check for pages whose motion follows the scroll: on a touch
phone (390px), it runs inertial swipes from several points on the page and reports swipes where the scroll reversed direction on its own or stopped and then started again,
with the scroll position where each swipe started and ended. `--travel` checks direction of travel and
arrival on a touch phone (390px), in `travel` in `report.json`:

- `upDiffers`: positions whose screen differs clearly (more than a small share of its pixels) between
  scrolling down and scrolling back up, with both screenshots (`travel-down-s<step>.png`,
  `travel-up-s<step>.png`). A difference is not a defect in itself: check it against what the plan says
  scrolling up shows (the skill `direction`, `references/scroll-motion.md`). Anything that changes over time,
  such as a looping animation, also shows up here.
- `heightChange`: the viewport height alone is shortened at several points of the page. `scrollMovedByPage`
  (the page's own script moved the scroll) and `blank` are findings. The browser resizes vh units as well,
  which a phone's bars do not, so the page height and `centerElementMove` are context for the screenshots
  (`travel-height-<percent>.png`), not findings.
- `arrival`: the page loaded fresh at the target of each in-page link (`href` starting with `#`, up to a
  dozen), with a screenshot (`travel-arrival-<n>.png`); `missing`, `offTarget` (under a fixed header or off
  the screen) and `blank` are findings. `--sensitivity "<selector>|<selector>"`
measures, on a touch phone at 390px, how far an element moves on screen per 40px of scroll, after waiting for
it to settle, with the scroll positions of the largest moves. Give one selector per section's main element
(the one the eye follows in that section's moving stretch), each matching only that element; an element that
simply scrolls with the page reads 40px, a pinned still one 0. Steps where the element is hidden (`display: none`) are skipped. It takes about one step per 40px of page
height for each selector, so on a long page run it on its own, in the background or with a long time limit.
Run it before and after a fix and compare. `--cta "<selector>"` checks, at every width, that the main call to
action (the first visible element matching the selector) is on the first screen at the top of the page.

`report.json` is written after each phase, so a run that is cut off keeps what it measured. Use a new output
folder for each run; the script warns when the folder already holds screenshots.

The script writes `report.json` and screenshots to the output folder and prints a summary. At its default
widths it scrolls the page one screen at a time, saves a screenshot of each step
(`w<width>-s<step>.png`) and measures the whole page, adding what each scroll step reveals: horizontal overflow, console
errors, tap targets under 44px, text under 14px, low text contrast, the page length in screen heights, and
in-page links whose target is missing, lands hidden under a fixed header or lands below the screen,
elements whose box crosses the left or right edge of the screen (`cutAtEdge`, one entry per element, capped per scroll
step and in all; inside pinned stages clipped with `overflow: hidden` the page width does not
change, so overflow alone misses them; a screen capture cropped on purpose while it zooms or pans is not a
finding), and scroll steps where nothing but a fixed header is visible (`blankSteps`). Scroll steps and the
reduced-motion and no-JavaScript passes cover a capped number of screens (`scrollStepsCovered`, `stepsCovered`). A last pass at the narrowest width saves screenshots with reduced
motion (`reduced-motion-*.png`) and with JavaScript disabled (`no-js-*.png`). Exit code 1 means a failure
(overflow or a console error); the other items are warnings to judge. Exit code 2 means wrong usage or
Playwright not found, and 3 means the page did not load; neither says anything about the page's design.

A simulated swipe does not reproduce a real phone's inertia exactly: a clean result is not proof of stability,
and the result should be reported that way. The script also cannot show the browser's bars appearing and
disappearing on a real phone. For a page with pinned or scroll-linked motion, report the real-phone checks
still open: scrolling down and back up through each pinned stretch, lifting the finger mid-motion, and the
moment the bars return.

Limits of the script: it measures window scrolling; when the page scrolls inside a container it warns, and
the scroll steps, `--gestures`, `--travel` and `--sensitivity` do not apply, so check those by hand. In-page links are tested by setting the URL hash, which skips click handlers; on a page
that computes landings in JavaScript, click the links in a browser instead. `blankSteps` counts text hidden
by `clip-path`, `scale(0)` or transparent child spans as visible, so an empty list does not prove there is no
blank screen; look through the scroll screenshots.

What the script cannot judge: contrast of text over images, gradients, canvas or SVG (text over images and
gradients is counted as `contrastSkipped`; text over canvas or SVG is compared with the nearest solid
background among its parent elements, which may not be what is drawn behind it), overlap of
text and pictures, and whether the page follows the brief. Check those by looking (sections 2 and 4).

When the script cannot run, check the same items by looking at screenshots and the code, and say in the
result that the measurements were not taken.

## 2. Look

When the page has a stated intensity level (a variant, or a single page built at level 1 or 2; see the skill `variants`), judge it against that level's required strength, failure criterion and kept caps (the skill `variants`,
`references/intensity-levels.md`); an ordinary scrolling page is not a finding at levels 1 and 2, and the page
still needs a direction that belongs to this product. A calmer page of a site, or a page meant to be read, is
judged by its own failure criterion in the skill `kakkoo-ui`, `references/site-kind.md`, section 2, not by a
level's.

Read the scroll screenshots and the page's copy against `references/ai-look-signs.md`. Write each finding as
"sign - place". Then apply the swap test: replace the product name with a competitor's in your head; any
headline, scene or picture that still works is a template finding.

## 3. Check the copy

When a copy source (approved copy, an earlier version, a brief) exists, compare the page's copy with it:
changed meanings, invented claims (numbers, customers, testimonials, prices), banned words from the project's
copy rules, and places where copy was cut to fit a scene.

When the brief, the direction or the scene plan is at hand, also read the page against them for copy
written for whoever built the page rather than for its visitors (the sign in `references/ai-look-signs.md`,
Copy). Copy the client approved for visitors is not such a finding, even when the brief quotes it.

## 4. Review the risks of boldness

For a page with pinned scenes, scroll-driven motion or large type:

- **Page length and scroll positions**: very long pages (dozens of screen heights) make in-page links land at
  the wrong place and scrolling on phones heavy.
- **Scroll stability**: run with `--gestures`; nothing pulls the page back after the finger lifts on touch
  devices.
- **Pacing**: run with `--sensitivity <main element>`; a small scroll in a moving stretch does not make the
  main element jump (the skill `direction`, `references/scroll-motion.md`).
- **Direction of travel and arrival**: run with `--travel`. Scrolling back up shows what the page decided for it, with no still
  screen to scroll through inside a pinned stretch; the picture stays continuous where a pinned stretch starts
  and ends; arriving by an in-page link or a reload shows the picture for that position; nothing stops or
  moves the reader's scroll to let a motion finish; on touch devices the page scrolls natively, and a
  position shows the same picture whether reached scrolling down or up (unless the page plays forward only);
  layout and pinned lengths do not change when only the
  viewport height changes.
- **Blank screens and cut elements**: the entries in `blankSteps` and `cutAtEdge`, confirmed in the
  screenshots (when `cutAtEdge` reaches its cap, look through the screenshots for more). A screen with nothing on it after a heading often means an animation lost its end state on
  resize.
- **Narrow screens**: text and pictures overlapping or shrinking inside pinned stages, in the 320-390px
  scroll screenshots.
- **Reduced motion and failed scripts**: in the `reduced-motion-*` and `no-js-*` screenshots, the whole
  content is still readable.
- **Contrast the script skipped**: text over pictures, gradients, canvas or SVG, checked by eye.
- **Drift from the brief**: patterns the brief banned, brand rules, and type sizes against the technical rules.

## 5. Report

Return the findings grouped as failures (must fix), risks of boldness, AI-look and template signs, and copy,
each with its place and the measured value or screenshot. Give a one-line verdict first: whether the page has
impact, and whether anything blocks release. Do not suggest toning the page down to fix an AI-look sign;
replace the sign with something that belongs to this product instead.
