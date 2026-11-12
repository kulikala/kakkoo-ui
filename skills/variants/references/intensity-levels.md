# Intensity levels

For each level: a "required strength" section to put into the variant's brief in place of the one in the
skill `brief`'s template, and the changes to make in that template's order. Patterns not to use are in the
shared brief (`<section: patterns not to use>`), and for intensity variants the fonts, colors and type scale
are in `<section: visual direction>`. Placeholders follow that template: `<angle brackets>` are replaced, `<section: X>` is the
number of the brief's section on X. At every level, the order's no-machine-made-look item points to
`<section: patterns not to use>` instead of `<section: required strength>`. The technical rules (reduced motion, a readable page when scripts fail,
widths, sizes, contrast) are shared by all levels and stay in the shared part of the brief.

## Level 1: Still

```markdown
## <section number>. Required strength

Impact comes from scale, the product's own screens and one place where color and texture gather, not from
motion. An ordinary scrolling page is the form here; a page that could belong to any product, or whose
first screen does not show the product, has failed.

- **Structure**: an ordinary scrolling page in the order of <section: page sections>.
- **Scale**: the hero headline is the largest thing on the screen; strength comes from size and space, with
  type weights <weights, e.g. 400-600>.
- **The product itself**: <screen captures / the client's photos> shown large, at least half the hero's width
  or full width under the headline, dense and real enough that a reader recognizes their own work.
- **One showpiece for color**: frame, navigation and buttons stay quiet; color and texture gather in
  <the showpiece, e.g. the main screen capture and the screen tour>.
- **Motion**: one short reveal on load. No loops, no parallax, no hover that scales.

Patterns not to use: see <section: patterns not to use>. Fonts and colors: see <section: visual direction>.

Swap test: if a headline or picture would still work with another product's name in it, strengthen the
direction again.
```

Order changes for level 1: replace the first item of "What is wanted" with "An ordinary scrolling page in
the order of the page sections; scale and the product's screens carry it"; drop the libraries and the 60fps
item (motion is one short reveal on load); replace the no-machine-made-look item's second sentence with
"Type weights and motion are limited as <section: required strength> says"; replace the item "The scene plan, the
motion, the fonts and the colors (within ...) are yours to decide" with "The layout is yours to decide; fonts and colors
are given in <section: visual direction>"; in the check and the report, read "scene" as "section".

## Level 2: Motion

```markdown
## <section number>. Required strength

Impact comes first. A scrolling page is the form here; a page that is merely quiet and tidy, or whose motion
only decorates, has failed. Strength comes from dynamic motion and eye guidance, smooth and following the
scroll (60fps).

- **Structure**: a scrolling page in the order of <section: page sections>. Sections may pin while their
  content changes, or scroll sideways, where that shows the product better.
- **Motion that explains**: every motion shows what the product does. For example: <three or four motions
  that mirror what this product does>.
- **Eye guidance**: in each section, decide the first point, the next point and the point to press, and lead
  the eye there with the order, size and light of the motion.
- **The product itself**: <screen captures / the client's photos> shown large and real.
- **Scale and color**: the hero headline is the largest thing on the screen; color gathers in <the showpiece>.
  Type weights stay within <weights, e.g. 400-600> unless the client asked to drop that cap; then remove
  this sentence.

Patterns not to use: see <section: patterns not to use>. Fonts and colors: see <section: visual direction>.

Swap test: if a headline, picture or motion would still work with another product's name in it, strengthen
the direction again.
```

Order changes for level 2: replace the first item of "What is wanted" with "A scrolling page in the order of
the page sections, with motion that explains the product; sections may pin while their content changes";
keep the libraries and 60fps; replace the no-machine-made-look item's second sentence with "Type weights are
limited as <section: required strength> says; motion is not limited" (or drop it when the cap was dropped);
replace the item "The scene plan, the motion, the fonts and the colors (within ...) are yours to decide" with "The layout and the
motion are yours to decide; fonts and colors are given in <section: visual direction>"; in the check and the
report, read "scene" as "section".

## Level 3: Scenes

Use the "required strength" section and the order of the skill `brief`'s template
(`brief/references/brief-template.md`) as they are. For intensity variants, replace "the fonts and the
colors" in "yours to decide" with a pointer to <section: visual direction>.
