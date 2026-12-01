# Intensity levels

For each level: the "required strength" section of the variant's brief, and the order for its designer.
Levels 1 and 2 have their own complete orders; level 3 uses the skill `brief`'s template. Placeholders follow
that template (`brief/references/brief-template.md`): `<angle brackets>` are replaced, `<section: X>` is the
number of the brief's section on X, `<number: X>` a count or size from the project, and text between
`[benchmark]` and `[/benchmark]`, `[earlier version]` and `[/earlier version]`, `[copy-only]` and
`[/copy-only]` is kept only when its condition holds (as that template says).

The shared brief holds the patterns not to use (`<section: patterns not to use>`) and, for intensity
variants, the fonts, colors and type scale (`<section: visual direction>`). For a direction variant, or a
single page at level 1 or 2 built without a visual direction section, replace "fonts and colors are given in
<section: visual direction>" in the order with "the fonts and the colors (within <section: brand rules>) are
yours to decide", and drop the "Fonts and colors: see" line from the required strength section. The technical rules (reduced
motion, a readable page when scripts fail, widths, sizes, contrast) are shared by all levels.
For direction variants, also apply the changes to the order and the required strength section in `direction-variants.md`, section 7 (the
designer's role, the facts list as copy source, plan first).

## Level 1: Still

### Required strength

```markdown
## <section number>. Required strength

Impact comes from scale, the product's own screens or the client's photos and one place where color and texture gather, not from
motion. An ordinary scrolling page is the form here; a page that could belong to any product, or whose
first screen does not show the product, has failed.

- **Structure**: an ordinary scrolling page in the order of <section: page sections>.
- **Scale**: the hero headline is the largest thing on the screen; strength comes from size and space, with
  type weights <a narrow range of type weights: from <section: visual direction> when the brief has one, otherwise chosen by the orchestrator>.
- **The product itself**: <screen captures / the client's photos> shown large, at least half the hero's width
  or full width under the headline, dense and real enough that a reader recognizes their own work.
- **Pictures**: apart from the logo and <screen captures / the client's photos>, pictures are drawn in code
  from <parts of the product's real screens> and <physical objects from the customer's industry>. They do not
  move.
- **One showpiece for color**: frame, navigation and buttons stay quiet; color and texture gather in
  <the one part of the page chosen as the showpiece>.
- **Motion**: one short reveal on load. No loops, no parallax, no hover that scales.

Patterns not to use: see <section: patterns not to use>. Fonts and colors: see <section: visual direction>.

Swap test: if a headline or picture would still work with another product's name in it, strengthen the
direction again.
```

### Order

```text
You are a world-class art director for websites and a front-end implementer. Design and implement
<one page / the pages in scope in the project at <path>> that present <product: what the site presents>,
<one line on what it does or stands for and who reads the page>. This is the still version: impact comes from scale, the product's own
screens or the client's photos and one showpiece for color, not from motion.

Working folder (change files only inside it; the brief, copy source and images may sit outside it and are
only read): <path>

The client's words (verbatim): "<client's words, unedited>"
[earlier version]
Treat the earlier version (<file or short description>) as falling short. Do not trace how it was built;
redesign the layout from the brief.
[/earlier version]

Read first:
1. <brief file> - the requirements. In particular <section: required strength>, <section: visual direction>
   (fonts, colors and type scale are given there), <section: patterns not to use>, <section: copy rules>
   (always follow them), <section: assets>, <section: brand rules>, and <section: technical rules>.
2. Copy source: <file with the approved copy>. Take the copy from here and keep its meaning[copy-only]; take
   nothing else from this file (not its layout, fonts or colors)[/copy-only]. Cutting it short is fine; do not
   invent new claims, testimonials, track records, numerical effects or prices, and do not use the banned
   words in <section: copy rules>.
3. The assets are only the <number: image files> files in <images folder>. Look at each one before using it.

What is wanted:
- An ordinary scrolling page in the order of the <number: page sections> page sections; scale and the
  product's screens carry it.
- <Screen captures / The client's photos> large and real; other pictures drawn in CSS or SVG from
  <parts of the product's screens> and <industry objects>, without motion.
- In each section, a first point for the eye; at the end, the eye gathers on "<call to action, or where the visitor goes next>".
- Motion: one short reveal on load, built so that the content is visible without it (with reduced motion, or
  if scripts fail, the whole content is readable). No loops, parallax or hover that scales.
- If the skill `modern-web-guidance` is available to you, use it before writing or changing HTML, CSS or
  client-side JavaScript, and follow it for how each effect is built within the technical rules here; this
  order still decides what the page does and how bold it is.
- No horizontal overflow from <number: min width>px to <number: max width>px wide. Headings do not break inside
  a word. Body text at least <number: body size>px, notes at least <number: note size>px, tap targets at least
  44px, contrast WCAG AA. Interactive parts (<the page's interactive parts>) as in
  <section: technical rules>.
- Do not use the patterns in <section: patterns not to use>. Type weights and motion are limited as
  <section: required strength> says.
- The layout is yours to decide; fonts and colors are given in <section: visual direction>.

How to check: with the browser automation you have, screenshot the page one screen at a time at widths
<number: desktop width> and <number: phone width>. Judge with your own eyes whether it belongs to this product
and whether the first screen shows the product, and fix it until it does. Also confirm there is no horizontal
overflow and no console error.

When done, report briefly: the list of sections (what is seen in each), what you checked, and what remains
unresolved.
```

## Level 2: Motion

### Required strength

```markdown
## <section number>. Required strength

Impact comes first. A scrolling page is the form here; a page that is merely quiet and tidy, or whose motion
only decorates, has failed. Strength comes from dynamic motion and eye guidance, smooth and following the
scroll (60fps).

- **Structure**: a scrolling page in the order of <section: page sections>. Motion is large enough to follow
  by eye (moves, zooms, rotations, mask reveals), not small fades; it does not need pinning. Sections may pin
  while their content changes, or scroll sideways, where that shows the product better, at the cost of page
  length.
- **Motion that explains**: every motion shows what the product does. For example: <three or four motions
  that mirror what this product does>.
- **Eye guidance**: in each section, decide the first point, the next point and the point to press, and lead
  the eye there with the order, size and light of the motion.
- **The product itself**: <screen captures / the client's photos> shown large and real.
- **Pictures**: apart from the logo and <screen captures / the client's photos>, pictures are drawn in code
  from <parts of the product's real screens> and <physical objects from the customer's industry>.
- **Scale and color**: the hero headline is the largest thing on the screen. [color cap]Color gathers in
  <the showpiece>.[/color cap] [weight cap]Type weights stay within <a narrow range of type weights: from <section: visual direction> when the brief has one, otherwise chosen by the orchestrator>.[/weight cap]

Patterns not to use: see <section: patterns not to use>. Fonts and colors: see <section: visual direction>.

Swap test: if a headline, picture or motion would still work with another product's name in it, strengthen
the direction again.
```

The caps stay by default. When the client asked to drop one, remove the text between `[weight cap]` and
`[/weight cap]` or `[color cap]` and `[/color cap]` here and the matching text in the order below.

### Order

```text
You are a world-class motion designer for websites and a front-end implementer. Design and implement
<one page / the pages in scope in the project at <path>> that present <product: what the site presents>,
<one line on what it does or stands for and who reads the page>. This is the motion version: a scrolling page whose motion explains the
product.

Working folder (change files only inside it; the brief, copy source and images may sit outside it and are
only read): <path>

The client's words (verbatim): "<client's words, unedited>"
[earlier version]
Treat the earlier version (<file or short description>) as falling short. Do not trace how it was built;
redesign the sections and their motion from the brief.
[/earlier version]
[benchmark]Do not imitate <benchmark>'s look; aim for motion of your own that goes beyond it.[/benchmark]

Read first:
1. <brief file> - the requirements. In particular <section: required strength>, <section: visual direction>
   (fonts, colors and type scale are given there), <section: patterns not to use>, <section: copy rules>
   (always follow them), <section: assets>, <section: brand rules>, and <section: technical rules>.
2. Copy source: <file with the approved copy>. Take the copy from here and keep its meaning[copy-only]; take
   nothing else from this file (not its layout, fonts or colors)[/copy-only]. Cutting it short is fine; do not
   invent new claims, testimonials, track records, numerical effects or prices, and do not use the banned
   words in <section: copy rules>.
3. The assets are only the <number: image files> files in <images folder>. Look at each one before using it.

What is wanted:
- A scrolling page in the order of the <number: page sections> page sections, with motion that explains the
  product; sections may pin while their content changes.
- <Screen captures / The client's photos> large and real, moving with zoom, pan and layering where that
  explains; other pictures drawn in CSS, SVG or Canvas from <parts of the product's screens> and
  <industry objects>.
- Eye guidance designed per section; at the end, gather the eye on "<call to action, or where the visitor goes next>".
- 60fps. Motion does not shift the layout. <The libraries the technical rules allow, with pinned
  versions> may be used. With reduced motion, or if the libraries fail to load, the
  whole content is readable statically.
- If the skill `modern-web-guidance` is available to you, use it before writing or changing HTML, CSS or
  client-side JavaScript, and follow it for how each effect is built within the technical rules here; this
  order still decides what the page does and how bold it is.
- No horizontal overflow from <number: min width>px to <number: max width>px wide. Keep the motion on phones
  without making it heavy. Headings do not break inside a word. Body text at least <number: body size>px,
  notes at least <number: note size>px, tap targets at least 44px, contrast WCAG AA. Interactive parts
  (<the page's interactive parts>) as in <section: technical rules>.
- Do not use the patterns in <section: patterns not to use>.[weight cap] Type weights are limited as
  <section: required strength> says.[/weight cap][color cap] Color gathers where <section: required strength>
  says.[/color cap] Motion is not limited.
- The layout and the motion are yours to decide; fonts and colors are given in <section: visual direction>.

How to check: with the browser automation you have, screenshot each section partway through the scroll
at widths <number: desktop width> and <number: phone width>. Judge with your own eyes whether the motion
explains the product and leads the eye, and whether the page belongs to this product, and fix it until it
does. Also confirm there is no horizontal overflow and no console error.

When done, report briefly: the list of sections (what is seen, how it moves), what you checked, and what
remains unresolved.
```

## Level 3: Scenes

Use the "required strength" section and the order of the skill `brief`'s template, with these changes for a
variant:

- In "required strength", replace the paragraph that starts "Patterns not to use:" with "Patterns not to
  use: see <section: patterns not to use>. There is no upper limit on type weight, color use or amount of
  motion." and, for intensity variants, add "Fonts and colors: see <section: visual direction>."
- In the order, add `<section: patterns not to use>` (and, for intensity variants, `<section: visual
  direction>`) to "Read first", and make the no-machine-made-look item read "Do not use the patterns in
  <section: patterns not to use>. Any taste or anti-cliché rules you know of beyond that list do not limit
  weight, color or motion here."
- For intensity variants, replace the whole item "The scene plan, the motion, the fonts and the colors
  (within <section: brand rules>) are yours to decide." with "The scene plan and the motion are yours to
  decide; fonts and colors are given in <section: visual direction>."
