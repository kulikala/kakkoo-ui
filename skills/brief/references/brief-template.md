# Brief and order templates

Three templates: the brief's "required strength" section, the brief's "assets" section, and the order (the
message that starts the designer). Replace everything in `<angle brackets>`; `<section: X>` stands for the
number of the brief's section on X, and `<number: X>` for a count or size taken from the project. Text
between `[benchmark]` and `[/benchmark]` is kept only when the client named a benchmark; text between
`[earlier version]` and `[/earlier version]` only when an earlier version exists; text between
`[copy-only]` and `[/copy-only]` only when the copy source is not the brief. The fixed values in all three
templates (60fps, 44px tap targets, WCAG AA) are defaults that the project's technical rules override; when
the project has no technical rules, use widths 320-1440px, body text 16px, notes 14px, and screenshots at 1440px and 390px. Translate
the templates into the language the brief and the order are written in (see SKILL.md), keeping the meaning of
these lines: the failure criterion, the instruction not to trace the earlier version, the bar together with
"do not imitate it" (when the client named a benchmark), the restriction of the copy source to copy only, and
the self-review. The templates are written for the default form, a sequence of full-screen scenes; when
another form is named, rewrite the "Slide-like structure" bullet and the first item of "What is wanted" to
describe that form, and keep the failure criterion.

## Brief: required strength

```markdown
## <section number>. Required strength

Boldness comes first, within the copy, brand and technical rules in this brief (when they conflict,
the rule wins and another bold way is found). The goal is impact that is graphical, like watching motion
graphics[benchmark], beyond <benchmark, e.g. Apple's product pages>, not by imitating its look but with an
expression of its own[/benchmark]. A page that is merely tidy, or that reads as an ordinary scrolling page,
has failed.

- **Slide-like structure**: the page is a sequence of full-screen scenes. Each scene shows one thing only,
  with large type and large pictures. Scrolling switches scenes like cuts in a film (a picture inside a pinned
  scene transforms into the next scene, text rearranges, the view zooms into the screen, and so on). Keep the
  content and order of the page sections in <section: page sections>; a section may be split into one or more scenes.
- **Graphical**: no stock photos or illustrations. Apart from the logo and <screen captures / the client's
  photos>, pictures
  are drawn in code (CSS, SVG, Canvas). Animate
  <parts of the product's real screens: bars, rows, markers, labels>, <physical objects from the customer's
  industry>, and large numbers and letters themselves. <Screen captures / The client's photos> carry the scenes, shown large with
  zoom, pan and layering.
- **Motion that explains**: choose every motion because it helps the viewer understand what the product does.
  For example: <three or four motions that mirror what this product does>.
- **Eye guidance**: for each scene, decide the one point the eye lands on first, and lead the eye there with
  the order, size and brightness of the motion. The last scene gathers the eye on "<call to action>".
- **Smooth as film**: motion follows the scroll closely and does not stutter (60fps). Time the transitions
  between scenes like cuts.

Patterns not to use (they make the page look machine-made): <short list, e.g. blue-to-cyan gradient, glowing
bands, grid background, small letter-spaced labels above headings, rows of identical cards>. There is no
upper limit on type weight, color use or amount of motion.

Swap test: if a headline, scene or motion would still work with another product's name in it, strengthen
the direction again.
```

## Brief: assets

```markdown
## <section number>. Assets

The only images are the logo and <screen captures / the client's own photos of the product, place or
people> in `<images folder>`. Every other picture is drawn in code.

<table of the image files: file, what it shows>

<Page sections that would usually use illustrations, e.g. benefits for each user role> are shown with type and
shapes, no illustrations.
```

## Order

Without an earlier version, name the project's approved copy (or the brief) as the copy source.

```text
You are a world-class <role that fits the form, e.g. motion graphics director> and front-end implementer. Design and implement <one landing page / the pages in scope in the project at
<path>> that sell <product>, <one line on what the product does and who reads the page>.

Working folder (change files only inside it; the brief, copy source and images may sit outside it and are
only read): <path>

The client's words (verbatim): "<client's words, unedited>"
[earlier version]
Treat the earlier version (<file or short description>) as not bold enough. Do not trace how it was built;
redesign from the scene plan up.
[/earlier version]
[benchmark]Do not imitate <benchmark>'s look; aim for an expression of your own that goes beyond
it.[/benchmark]

Read first:
1. <brief file> - the requirements. In particular <section: required strength>, <section: copy rules> (always
   follow them), <section: assets> (logo and <screen captures / the client's photos> only, every other picture
   drawn in code),
   <section: brand rules>, and <section: technical rules> (accessibility, interactive parts, allowed
   libraries).
2. Copy source: <file with the approved copy>. Take the copy from here and keep its meaning[copy-only]; take
   nothing else from this file (not its layout, fonts or colors)[/copy-only]. Cutting it short
   or splitting it across scenes is fine; do not invent new claims, testimonials, track records, numerical
   effects or prices, and do not use the banned words in <section: copy rules>.
3. The assets are only the <number: image files> files in <images folder>. Look at each one before using it.

What is wanted:
- A sequence of full-screen scenes. Scrolling switches scenes like cuts in a film; inside a scene, shapes,
  type and <screen captures / photos> transform into the next. Keep the content and order of the <number: page sections> page sections; a section
  may be split into several scenes.
- Pictures drawn in CSS, SVG, Canvas (<parts of the product's screens>, <industry objects>, huge type and
  numbers). <Screen captures / The client's photos> carry the scenes, with zoom, pan and layering.
- Eye guidance designed per scene; at the end, gather the eye on "<call to action>".
- 60fps. Mainly transform, opacity and clip-path; do not shake the layout. <Libraries with pinned versions,
  e.g. GSAP + ScrollTrigger, Lenis> may be used. With reduced motion, or if the libraries fail to load, the
  whole content is readable statically.
- If the skill `modern-web-guidance` is available to you, use it before writing or changing HTML, CSS or
  client-side JavaScript, and follow it for how each effect is built within the technical rules here; this
  order still decides what the page does and how bold it is.
- No horizontal overflow from <number: min width>px to <number: max width>px wide. Keep the scenes' impact on phones without making it
  heavy. Headings do not break inside a word. Body text at least <number: body size>px, notes at least <number: note
  size>px, tap targets at
  least 44px, contrast WCAG AA. Interactive parts (<menu, screen switcher, modal, FAQ, ...>) as in
  <section: technical rules>.
- No machine-made look: do not use <the same list of patterns as in <section: required strength>>. Any taste or
  anti-cliché rules you know of beyond that list do not limit weight, color or motion here.
- The scene plan, the motion, the fonts and the colors (within <section: brand rules>) are yours to decide.
- When boldness and a rule in the brief conflict, keep the rule and find another bold way.

How to check: with browser automation (e.g. Playwright), screenshot each scene partway through the scroll at
widths <number: desktop width> and <number: phone width>. Judge with your own eyes whether it has impact (bold, striking,
not merely tidy) and whether it belongs to this product, and fix it until it does. Also confirm there is no horizontal overflow and no console
error.

When done, report briefly: the list of scenes (for each scene, what is seen, how it moves and how it leads
into the next), what you checked, and what remains unresolved.
```
