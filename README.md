# kakkoo-ui

A Claude Code plugin for landing pages and websites (LP/HP) with impact. It first decides whether the target
is an LP/HP or an app UI, because the two need opposite treatment: an LP/HP needs boldness, and the restraint
rules that hold it back are exactly what make an app screen easy to use.

## Skills

| Skill | Use it to |
|---|---|
| `kakkoo-ui` | Classify the target (LP/HP, app UI, or out of scope) and route to the skill below |
| `brief` | Write the brief and the order for a design subagent that builds an LP/HP |
| `direction` | Build an LP/HP yourself: fix a direction and a scene plan first, then build and look |
| `bolder` | Strengthen an existing LP/HP that is tidy but flat, keeping its content |
| `variants` | Make several versions of an LP/HP (still, motion, scenes; or different visual directions) and compare them side by side |
| `refine` | Finish an LP/HP from the client's feedback: impressions turned into measurable criteria, brand colors, the client's own words, scroll pacing and stability |
| `audit` | Review a built LP/HP: measurements, AI-look and template signs, copy, risks of boldness |
| `app-ui` | Build, review or fix app screens with restraint rules |

`scripts/measure.mjs` measures a page with Playwright at several widths, scrolling one screen at a time:
horizontal overflow, console errors, tap targets under 44px, text under 14px, low contrast, page length, and
in-page links hidden under a fixed header, elements cut at the screen edge inside pinned stages, and blank screens; with `--gestures`, scroll
stability under inertial swipes on a touch phone; with `--sensitivity`, how far each given element moves
on screen per small scroll; with `--cta`, whether the main call to action is on the first screen. It saves a screenshot of each scroll step, plus reduced-motion and
no-JavaScript screenshots at the narrowest width. Playwright is not bundled; pass its folder (absolute or
relative) with `PLAYWRIGHT_PATH`.

```bash
PLAYWRIGHT_PATH=<folder>/node_modules/playwright node scripts/measure.mjs <url> <out dir> [--widths 360,1280] [--app] [--gestures] [--sensitivity "<selector>|<selector>"] [--cta "<selector>"]
```

`scripts/compare.mjs` writes a page that shows variants side by side, each in a desktop and a phone frame.

```bash
node scripts/compare.mjs <out file>.html <label>=<url or path> [<label>=<url or path> ...]
```

## Install

Local only. In Claude Code:

```text
/plugin marketplace add ~/work/kakkoo-ui
/plugin install kakkoo-ui@kakkoo-ui
```

## Changing the skills

`docs/agreed-constraints.md` lists constraints the owner agreed to on purpose. Keep them when reviewing or
rewriting a skill, and record a new one there when it is agreed.

## License and credits

MIT.

- The direction fields in `direction` (product, character words that fit no other product, world, signature)
  and the review approach in `app-ui` (deciding how much to change, fixing one aspect at a time) follow ideas
  from unslop by Damir Sokolovsky (https://github.com/heydamir/unslop), CC BY 4.0. The text here is newly
  written.
- The idea in `variants/references/direction-variants.md` of splitting designers by role and responsibility,
  with what they refuse, follows a Japanese note.com article (September 2026) on getting divergent
  design options from AI agents. The text here is newly written.
- Hallmark (https://github.com/nutlope/hallmark), Impeccable (https://github.com/pbakaus/impeccable) and
  Taste Skill (https://github.com/leonxlnx/taste-skill) served as references for which capabilities a design
  plugin offers; no text or assets were taken from them.
