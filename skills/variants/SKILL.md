---
name: variants
description: Produce several variations of a landing page or marketing website (LP/HP) for the client to choose from - at different levels of motion and expression (a still version, a version with motion on a normal scrolling page, a full scene version), in different visual directions, or both - and compare them side by side. Use when asked for options, alternatives, "a few versions", "a calmer version too", or when it is unclear how bold the client wants the page. For one page at full strength, use brief or direction; for app UI, use app-ui.
---

# Variations of an LP/HP

The boldest page is not always the one the client picks. Some audiences, devices or brands are better
served by a calmer page, and a client often decides how bold to go only after seeing versions side by side.
Variations give that choice, and they are only useful if each one differs from the others along a stated
axis and is complete on its own.

## 1. Choose the axes

There are two axes. Decide which one the choice is about, and vary only that one; everything else is shared.

- **Intensity**: the same visual direction at different levels of motion and expression. Use it when the
  question is how bold the page should be. The levels are in `references/intensity-levels.md`:
  1. **Still**: an ordinary scrolling page; motion is one short reveal on load. Restraint rules that cap
     weight, color and motion are kept: at this level they are the design, not a ceiling.
  2. **Motion**: an ordinary scrolling page with motion that explains the product (bars that grow, a marker
     that crosses and stops, rows that re-sort, a section that pins while its content changes) and designed
     eye guidance. Caps on type weight and color stay by default (drop them when the client asks for more);
     motion is uncapped.
  3. **Scenes**: the page as a sequence of full-screen scenes, no caps on expression (the default of the
     skill `brief`).
- **Direction**: different visual worlds at the same intensity: type, color, layout, material, each drawn
  from the product's world in its own way. Use it when the look itself is undecided. How to make such variants actually differ (designers
  with different roles and responsibilities, a shared brief that gives the concept but leaves the expression
  open, a neutral base, a reviewer who planned nothing) is in
  `references/direction-variants.md`.

When the caller has not said what the choice is about, ask; if they cannot be asked, offer the three
intensity levels in one direction, because how much motion to use is the decision most often left open.
Varying both axes multiplies the set; keep it to what the client can compare in one sitting and say which
combinations were left out.

A variant on the copy (a revised wording) is made only when the caller asks for it, and it stays within the
facts of the copy source like any other copy. Direction variants are the exception: each designer writes
their own words from a facts list (`references/direction-variants.md`, section 2).

## 2. Share everything that is not the axis

Write the shared part of the brief once (what each content section holds is in the skill `brief`,
`references/brief-contents.md`): product and readers (for direction variants, also the concept and the plan for the page), page sections (for direction variants, their content only, without an order), copy
rules, copy source (for direction variants, a facts section instead),
brand rules, assets, the patterns not to use (in a section of their own, which each level's "required
strength" section points to), technical rules (see the skill `brief`, section 6). For intensity variants the
shared part also holds the visual direction: the orchestrator writes the direction (as in the skill
`direction`, section 2) and fixes the fonts, the colors and the type scale in a "visual direction" section,
so that every designer uses the same ones. The patterns list lives only in its own section, and every order
points to that section instead of repeating the list word for word.

For direction variants, what is shared and what is withheld follows `references/direction-variants.md`,
section 2: the concept and the plan for the page (what it must achieve and cover, the call to action, its
layers) in full, the expression not at all.

Each variant gets its own brief file: the shared part, copied unchanged, plus that variant's own sections, so
that each designer reads one file and section numbers stay the same across variants. Each variant gets only:

- its own "required strength" section and order, from `references/intensity-levels.md` for its level, and
- for direction variants, its designer's role file (`references/direction-variants.md`, section 1), a
  separate file kept outside the variant's folder (section 7 there), not a section of the brief; the
  designer's plan (section 4 there) serves as that variant's direction, and fonts and colors are the
  designer's to decide.

Each variant is built in its own folder with the same file names, so the pages can be compared and swapped;
for direction variants, the files of the home page's sections are each variant's own.

## 3. Build each variant on its own

- **Direction variants** are built independently: separate design subagents that do not see each other's
  work or an earlier version's look, each with its own role, planning first and building from a neutral base,
  as `references/direction-variants.md` describes. A builder that sees another variant converges on it, and
  the set collapses into one look in several colors.
- **Intensity variants** share the direction on purpose: the same fonts, colors and copy, so the client
  compares only the amount of motion and expression. Build them from the same direction document, not by
  adding motion to the stiller file; a variant built on top of another inherits its ceiling.

For a level 3 variant, `brief` and `direction` apply in full, except where `references/direction-variants.md`
says otherwise for direction variants. For levels 1 and 2, the level's required
strength and order in `references/intensity-levels.md` replace those of `brief`'s template, including the
level's own failure criterion and the caps it keeps; the rest of `brief` and `direction` (facts, copy rules,
assets, pictures drawn from the product, roles, review) applies as written.

## 4. Audit and compare

Run the skill `audit` on each variant, telling it the variant's level; `audit` judges a level 1 or 2 variant
against its own level (section 2 of `audit`); for direction variants, tell it the copy source is the facts
list and also run the copy check in `references/direction-variants.md`, section 5. Have requirement failures
fixed and audit the fixed variant again (for direction variants, also the copy check); intensity variants go back to their designer (the skill `brief`, section 7); for
direction variants, who fixes them is decided at that point (`references/direction-variants.md`, section 7). For
direction variants, then hand the final `audit` reports and screenshots to the reviewer in
`references/direction-variants.md`, section 6. Then put the variants side by side:

```bash
node <plugin root>/scripts/compare.mjs <out file>.html <label>=<url or path> [<label>=<url or path> ...]
```

`<plugin root>` is the folder that holds `.claude-plugin/`, two levels above this skill's folder. The page
shows each variant in a desktop and a phone frame that scroll independently. For local files, write the
page into the folder that holds the variants' folders and serve that folder (for example
`python3 -m http.server` there); the frames load each variant by a path relative to the page.

## 5. Present

Give the client a short table: each variant, its value on the axis (for direction variants, its designer's
responsibility), who or what it suits (for intensity variants, for example
"Still: for older readers and low-end phones; nothing moves", "Scenes: the strongest impression, the longest
page"), and the audit's verdict. Report requirement failures (overflow, contrast, copy) as failures;
differences of taste are what the client is choosing between, so do not drop or hide a variant for taste. A
ranking from a reviewer who built none of the variants (`references/direction-variants.md`, section 6) may
be shown as advice, with its reasons.
