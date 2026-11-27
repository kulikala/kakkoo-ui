---
name: app-ui
description: Build, fix or review app screens (dashboards, admin panels, settings, data tables, editors, multi-step forms, onboarding inside an app) so they are calm, consistent and quick to use, and do not look machine-made. Applies restraint rules that kakkoo-ui's LP/HP skills deliberately drop. Use when the target is an app UI, including when told an app "looks AI-made" or "feels off". Not for landing pages or marketing sites (use kakkoo-ui to route those), and not for user research, information architecture of a whole product, or building a design system from scratch.
---

# App UI: restraint is the policy here

On an app screen people come back to do work. What helps them is predictability: the same spacing, the same
type roles, color that means something, motion that answers their actions. The limits that cap a landing page
(few type weights, one accent, motion only as feedback) are what make an app screen easy to scan, so in app
UI they are kept, not removed. Impact on an app screen comes from precision and from details that fit the
product's work, not from scale or spectacle.

## What this skill does and does not do

- **Does**: build new screens within the project's stack and existing patterns; review existing screens and
  list what makes them hard to use or machine-looking; fix them in passes (below).
- **Does not**: research users, restructure the product's navigation as a whole, or invent a design system.
  When the project has a design system or component library, it wins over the rules here; findings that
  would change it go to the caller as proposals.

## Rules

The rules and their reasons are in `references/restraint-rules.md`. Read it before building or reviewing.
In short: one spacing scale; a neutral palette with one accent used for the primary action and the most
important state; two or three type weights, hierarchy by size and color; one icon set; motion only as
feedback; every screen designed in its empty, loading, error and full states; numbers aligned.

When the skill `modern-web-guidance` is available, use it before writing or changing HTML, CSS or
client-side JavaScript: it holds current web platform practice that model training lags behind. It decides
how each effect is built within the project's technical rules; the restraint rules decide what the screens look like.

## Review

1. Look at the screens at the widths they are used at (desktop first for most apps, plus the narrowest
   supported width). The measuring script in the skill `audit`'s folder runs in app mode:

   ```bash
   node <audit skill folder>/scripts/measure.mjs <url> <out dir> --app --widths <widths>
   ```

   Pass the widths the app supports in `--widths` (for example `1024,1280,1440`, plus the narrowest
   supported width); overflow below the supported range is not a finding. In app mode the script measures the whole page at each width, takes one
   screenshot of the first screen (plus the reduced-motion and no-JavaScript screenshots), and skips the page-length warning. Run it on each screen in scope. Its 44px tap-target and 14px text warnings are findings for touch
   screens and for body text; in dense desktop tables and toolbars, judge them against the rows' purpose
   (a 32px row button on a mouse-driven admin table is acceptable, a 12px body text is not).

   `<audit skill folder>` is the folder of the installed skill `audit`, next to this one when both are
   installed. When the script is not available or cannot run, look at screenshots and the code, and say the
   measurements were not taken. Playwright is
   found as the skill `audit`, section 1, describes; use the project's own or one installed in a scratch
   folder, not a global install without the caller's agreement.
2. List findings as "rule - place", against the restraint rules, and check the states the screens do not show
   yet (empty, loading, error, long text, many rows).
3. Decide the extent: a screen that breaks most rules gets every pass; a screen that is mostly consistent gets
   only the fixes for its findings, keeping its brand and layout; a screen with nothing worth changing is
   reported as such, with at most a few small suggestions. Do not change a good screen just to make it look
   different.

## Fix in passes

Fix one aspect across all affected screens before moving to the next, so each pass can be checked on its own:
spacing, color, type, icons, copy, layout and states, motion. After the passes, look at the screens again and
run the measuring script.
