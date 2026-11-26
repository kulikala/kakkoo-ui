# Direction variants that actually differ

Direction variants come from several designers with different roles, each working on the page from a
different responsibility. A designer answerable for "seen at a glance" and one answerable for "read and
compared" solve the same page differently; one designer asked for several versions, or several designers with
the same role, give one idea in several colors. How many designers to use follows from how many
clearly different responsibilities are worth comparing for these readers, within what the client can compare
in one sitting.

Two things decide whether the variants differ and still serve the project: the roles (section 1) and how much
the designers share (section 2).

Direction variants are built at level 3 (see `intensity-levels.md`) unless the caller names a level; all
variants use the same level.

## 1. Give each designer a different role and responsibility

List the effects the page must achieve for its readers (from the concept and the plan in section 2), and give
each designer one of them as their responsibility, with a role from the reader's world that would naturally
answer for it. Responsibilities differ between designers;
that difference is what makes the variants differ. Style labels (minimal, editorial, brutalist) are not roles:
each designer falls back on the web's usual patterns under the label.

For each designer, write a role file. It replaces the persona at the start of the order (section 7); the
designer's plan (section 4) becomes that variant's direction. Write in it what lets the designer work from
their responsibility:

- **The responsibility**, in one word or phrase (seen at a glance; read and compared; remembered by its
  shape), with a sentence on what a page that meets it could look like.
- **The role behind it**: the work this person has done for years and what they grew up looking at, as
  concrete things they can draw from. For example, for a page selling a scheduling app: airport departure
  boards and wayfinding signs; the infographics pages of a daily newspaper; concert posters set in large type.
  A job title alone gives nothing to draw from.
- **What they refuse**: a few patterns that are not their way, usually the moves the other designers rely on.
  Refusals remove the easy exits, so each designer has to answer for their own responsibility.
- **How they work**: one version only; push the page toward their own responsibility instead of aiming at the
  middle; describe choices by what is done ("headings in a condensed heavy sans at 96px"), not by adjectives
  ("modern", "clean"); never open another variant's folder or another designer's role file or plan.

When the caller names the roles, use them as given; change them only when the caller asks. Roles are chosen
per project; some examples:

- a restaurant: the menu photographer / the chalkboard writer;
- a public service's procedures: the counter clerk / the editor of the town newsletter / the public signage
  designer;
- B2B software: the writer of operations manuals / the trade-show panel designer / the author of sales
  proposals / the analyst who builds comparison tables.

## 2. Share the concept and the plan; leave the expression open

What the designers share decides both whether they understand the project and whether their variants differ.

- **Share what everyone must get right.** A designer who has to guess the concept or the plan misreads the
  project, and the variant fails however good it looks. Every designer gets:
  - the product, the readers and their problem;
  - the concept: what the page argues, for whom, and why now;
  - the plan for the page: the key message (the idea the reader should keep, in one or two sentences); the
    stance (whose voice speaks and who is the subject; an LP speaks from the reader's side, not the maker's);
    what the page must achieve and what it must cover (as content, not in an order); the call to action and
    what happens after it; and, when the page has layers (for example a company's idea, its products, the item
    being sold), each layer and where it is told, or every variant will lead with the narrowest one.
- **Withhold what makes the variants converge.** Designers given the same visual theme, section order,
  images or wording build nearly the same page from them. Do not give headlines or sentences to use (mark the
  key message as meaning to convey, not wording: two designers given a sentence will both make it the
  headline), the order or layout of the home page's sections, a visual theme or motif, sizes, colors and fonts
  beyond the fixed brand rules, images chosen for a layout, the earlier version's screens, or the client's
  taste.
- **Rules and material stay shared**: the facts the reader may be told, written as bare facts rather than
  sentences ready to paste (each designer writes their own words from them), the copy rules, the brand rules
  the client fixed (logo use, a required brand color), the assets the brief allows (the skill `brief`,
  section 4), the patterns not to use, the list of pages and how they link, the technical rules and the
  quality floor.

For direction variants, these lists are the shared brief (the skill `variants`, section 2). Check each line
of it: if it could be copied straight into a headline, a layout, a color or an order, it gives the expression
away; rewrite it as the idea behind it, or remove it. Quote the client's words about the goal and the strength
as the skill `brief` says, but leave out whole sentences about the look (colors, references, "like X").

## 3. Start from a neutral base

The skill `brief`, section 2, says why an earlier version is not handed over. For direction variants, give
every designer the same blank base instead: the page's HTML shell, its build and serve setup, the assets the brief allows,
and neutral styles (black, white and grey only; inline when the page is one file), with the home page's content
area empty, plus the build setup and placeholder sub-pages when the project has them. Each designer gets a copy of the base in their own folder.

## 4. Plan before building, and answer only facts

Have each designer first write a plan, without code: one line of concept; colors with hex values, roles and
the contrast of body text; fonts with weights and the type scale; the home page's sections with their
headlines and button labels in the designer's own words (facts from the facts list only); a wireframe per
section (at level 3, the scene plan with a sketch per scene); the first screen at phone and desktop size; who the version speaks to and who it does not; how the
refusals are kept; questions about facts and image requests.

The orchestrator reads all plans before building starts and sends back any plan that speaks from the maker's
side, loses the key message, breaks the stance or the copy rules, or looks like one of the others (compare
structure, words and the treatment of images, not only colors and fonts); say what to move away from without
describing the other plan. Headlines are not checked for
wording.

The orchestrator answers only questions of fact and background, never questions of look ("which color is
better?"), and suggests no colors beyond the fixed brand rules, not even as examples: designers drift toward
any color they are shown. Collect the image requests of all designers and, before building starts, supply one shared set from the assets the brief allows (the skill
`brief`, section 4): if it differs from the base, copy it into every variant's folder, update the assets section in every
variant's brief, and give the new file list in the go-ahead message. Answer requests for other pictures with "draw them in code"; do not make different
pictures for each variant.

## 5. Check the words against the facts

The orchestrator's copy check (the skill `brief`, section 6) matters more here, because each designer writes
their own words, and designer-written copy tends to add facts that are not in the facts list. Read every visible sentence of each variant against the facts list.
Also look for words whose referent is outside their block ("this approach" pointing at the previous section),
words from the maker's workflow ("to be confirmed"), and sentences whose subject is missing. Show the list of
proposed changes to the caller before sending it to the designers when the caller can be reached; otherwise
send only the sentences that go beyond the facts list and report the rest.

## 6. A reviewer who planned nothing

Have one reviewer who took no part in planning read the shared part of one variant's brief file, the variants, their screenshots and
the `audit` reports
(the skill `variants`, section 4), without changing anything (a read-only agent type) and without reading the
designers' plans, so the authors' explanations do not come first. The reviewer looks first at what `audit`
does not:

1. Are the variants actually different, or one idea in several colors?
2. Does any sentence go beyond the facts list?
3. What only this variant can say, and whether it works on the reader.
4. Cost of building it out against its effect, and whether it survives final screens and copy.

The reviewer reports, per variant: take / take with conditions / drop (drop only for failed requirements, as
`audit` found them), two strengths and two weaknesses with section and width, a ranking with reasons, which
parts of which variant to combine if combining, and problems common to all variants (which point back to the
brief or the copy).

## 7. The order for each designer

Use the order for the variants' level (`intensity-levels.md`), changed as follows:

- Replace the opening "You are a world-class ..." sentence with the designer's role and responsibility from
  the role file, and put the role file first under "Read first", followed by the brief's concept and plan
  sections.
- In "Read first", replace the copy-source item with: "Facts list: <section: facts>. Write all copy yourself
  from these facts only; do not invent claims, testimonials, track records, numerical effects or prices, and
  do not use the banned words in <section: copy rules>."
- Wherever the order or its required strength section fixes the order of the page sections, keep only the
  content: the order of the home page's sections is the designer's.
- In the order and its required strength section, replace the motion examples, the showpiece and the
  placeholders for picture material with the product facts
  they would come from (what the product does, the parts of its screens, the readers' industry); each designer
  chooses their own motions, showpiece and pictures in the plan.
- In the `[earlier version]` block, keep the sentence that treats the earlier version as falling short ("as
  not bold enough" at level 3) but name no file and do not describe its look.
- In "The client's words", quote the client's words except sentences about the look (section 2).
- Drop `<section: visual direction>` from "Read first" and from the required strength section; fonts and
  colors are the designer's.
- Add: "Build from the neutral base already in your working folder."
- Add: "First write only the plan (the items in section 4), return it in your report and stop." The
  orchestrator saves the plans and the role files outside the folder that holds the variants (which is also
  the folder `compare.mjs` serves), so the reviewer (section 6) and the other designers do not read them; it
  passes each designer only their own role file. The order's final report applies to the build, after the
  go-ahead.
- At level 1 or 2, a weight cap in the required strength section stays as a range the designer applies to
  the fonts they choose.

Write `audit` output and the comparison page outside the variants' folders, and build the comparison page
only after the fixes, so no designer sees another variant while still working.
  Run each designer as a subagent that can be continued; after reviewing the plan, continue the same
  subagent with the answers and the go-ahead to build, so it keeps its role and its plan.
