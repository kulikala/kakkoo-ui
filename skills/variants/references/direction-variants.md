# Direction variants that actually differ

Direction variants come from several designers, each working on the page from a different responsibility
toward its readers. Designers answerable for different effects on the reader solve the same page differently;
one designer asked for several versions, or several designers with the same responsibility, give one idea in
several colors. How many designers to use follows from how many clearly different responsibilities are worth
comparing for these readers (at least two), within what the client can compare in one sitting. If fewer than
two clearly different responsibilities can be found, tell the caller and offer intensity variants instead.

Two things decide whether the variants differ and still serve the project: the roles (section 1) and how much
the designers share (section 2).

Direction variants are built at level 3 (see `intensity-levels.md`) unless the caller names a level; all
variants use the same level.

## 1. Give each designer a different role and responsibility

Take the concept and the plan for the page (section 2) from the caller's material; when they are missing, draft
them and have the caller confirm them before writing any role file, because every responsibility is built on
them; when the caller cannot be reached, go on with the draft and report it as unconfirmed. From the plan's
list of what the page must achieve, take or derive the effects on its readers, and give
each designer one of them as their responsibility: the effect their page leads with. The page still achieves
and covers everything in the plan for the page; the responsibility decides what comes first and what the page is built
around. An effect every page shares (the reader understands the product, the reader presses the button) is
not a responsibility; two effects are different when meeting each changes what the reader meets first and
what the page is built around. Then give each designer a role whose own everyday work already answers for that
effect, so the designer has a practice to draw from rather than a label. The role need not be a web designer;
it can be any trade, in the world of these readers or this product, whose work makes that effect happen. Find
the roles project by project; a set of roles carried over from another project brings that project's answers
with it. Style labels are not roles: each designer falls back on the web's
usual patterns under the label.

For each designer, write a role file. It is the first thing the designer reads, and its role and
responsibility replace the role in the opening "You are a world-class ..." sentence of the order (section 7); the designer's
plan (section 4) becomes that variant's direction. Write in it what lets the designer work from
their responsibility:

- **The responsibility**: the effect on the reader this designer answers for, in a short phrase, with a
  sentence on what the reader does or takes away on a page that meets it.
- **The role behind it**: the work this person has done for years and what they grew up looking at, named as
  concrete works, objects or places they can draw from. A job title alone gives nothing to draw from. These
  sources differ per designer and belong to the role; they are not look references from the client (section
  2). They inform how the designer works; the page does not reproduce them as its motif or imagery.
- **What they refuse**: a few things this trade would not do to get its effect, taken from the role's own
  practice. Do not write them by imagining the other designers' looks: that fixes looks before any plan
  exists. Refusals remove the easy exits, so each designer has to answer for their own responsibility.
- **How they work**: one version only; push the page toward their own responsibility instead of aiming at the
  middle; describe choices by what is done, with values, not by adjectives ("modern", "clean"); never open
  another variant's folder or another designer's role file or plan.

When the caller names the roles, use them as given; change them only when the caller asks. If the caller
names roles without responsibilities, derive each responsibility from its role.

## 2. Share the concept and the plan; leave the expression open

What the designers share decides both whether they understand the project and whether their variants differ.

- **Share what everyone must get right.** A designer who has to guess the concept or the plan misreads the
  project, and the variant fails however good it looks. Every designer gets:
  - the product, the readers and their problem;
  - the concept: what the page argues, for whom, and why now;
  - the plan for the page: the key message (the idea the reader should keep, in one or two sentences); the
    stance (whose voice speaks and who is the subject; a website speaks from the reader's side, not the maker's);
    what the page must achieve and what it must cover (as content, not in an order); the call to action (or where the visitor goes next) and
    what happens after it; and, when the page has layers (for example a company's idea, its products, the item
    being sold), each layer and on which page it is told (not where on the page), or every variant will lead with the narrowest one.
- **Withhold what makes the variants converge.** Designers given the same visual theme, section order,
  images or wording build nearly the same page from them. Do not give headlines or sentences to use (mark the
  key message as meaning to convey, not wording: two designers given a sentence will both make it the
  headline), the order or layout of the home page's sections, a visual theme or motif, sizes, colors and fonts
  beyond the fixed brand rules, images chosen for a layout, the earlier version's screens, or the client's
  taste.
- **Rules and material stay shared**: the facts the reader may be told, written as bare facts rather than
  sentences ready to paste (each designer writes their own words from them), the copy rules, the brand rules
  the client fixed (logo use, a required brand color), the assets the brief allows (the skill `brief`,
  section 4), the patterns not to use, the list of pages and how they link (the skill `brief`, `references/site-structure.md`), the technical rules and the
  quality floor.

For direction variants, these lists are the shared brief (the skill `variants`, section 2). Check each line
of it: if it could be copied straight into a headline, a layout, a color or an order, it gives the expression
away; rewrite it as the idea behind it, or remove it. Quote the client's words about the goal and the strength
as the skill `brief` says, but leave out whole sentences about the look (colors, references, "like X").

## 3. Start from a neutral base

The skill `brief`, section 2, says why an earlier version is not handed over. For direction variants, the
orchestrator prepares, before sending the orders, and gives
every designer the same blank base instead: the page's HTML shell, its build and serve setup, the assets the brief allows,
and neutral styles (black, white and grey only; inline when the page is one file), with the home page's content
area empty, plus placeholder sub-pages when the project has them. Each designer gets a copy of the base in their own folder.

## 4. Plan before building, and answer only facts

Have each designer first write a plan, without code: one line of concept; colors with hex values, roles and
the contrast of body text; fonts with weights and the type scale; the home page's sections with their
headlines and button labels in the designer's own words (facts from the facts list only); a wireframe per
section (at level 3, the scene plan with a sketch per scene); the first screen at phone and desktop size; who the version speaks to and who it does not; how the
refusals are kept; how the plan answers the responsibility; questions about facts and image requests.

The orchestrator reads all plans before building starts and sends back any plan that speaks from the maker's
side, loses the key message, drops something the page must achieve or cover (section 2), breaks the stance or the copy
rules, or looks like one of the others (compare
structure, words and the treatment of images, not only colors and fonts); point the designer back to their own responsibility and refusals and name which part of
the plan to rethink (structure, first screen, treatment of images), without describing the other plan. Headlines are not checked for
wording.

The orchestrator answers only questions of fact and background, never questions of look ("which color is
better?"), and suggests no colors beyond the fixed brand rules, not even as examples: designers drift toward
any color they are shown. Collect the image requests of all designers and, before building starts, supply one shared set from the assets the brief allows; it is material, not a layout choice, and each designer
decides whether and how to use it (the skill
`brief`, section 4): if it adds files that are not in the base yet, copy them into every variant's folder, update the assets section in every
variant's brief, and give the new file list in the go-ahead message. Treat answered facts the same way: add
each to the facts section of every variant's brief, so the copy check (section 5) reads every page against
the same facts. Answer requests for other pictures with "draw them in code"; do not make different
pictures for each variant.

## 5. Check the words against the facts

The orchestrator's copy check (the skill `brief`, section 6) matters more here, because each designer writes
their own words, and designer-written copy tends to add facts that are not in the facts list. Read every visible sentence of each variant against the facts list.
Also look for words whose referent is outside their block ("this approach" pointing at the previous section),
words from the maker's workflow ("to be confirmed"), wording from the brief, the designer's plan or the
designer's order (section 7) that became copy for visitors (the skill `audit`, section 3), and sentences whose
subject is missing. Show the list of
proposed changes to the caller before sending it to whoever fixes each variant (section 7) when the caller can be reached; otherwise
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
`audit` found them), strengths and weaknesses, each with section and width, a ranking with reasons, which
parts of which variant to combine if combining, and problems common to all variants (which point back to the
brief or the copy).

## 7. The order for each designer

Use the order for the variants' level (`intensity-levels.md`), changed as follows:

- Replace the role in the opening "You are a world-class ..." sentence with the designer's role and
  responsibility from the role file, and put the role file first under "Read first", followed by the brief's concept and plan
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

Who redoes a sent-back plan, who builds a variant after the go-ahead, and who fixes it after `audit` and the
copy check is decided by the orchestrator when it gets there: the agent that worked on that variant so far,
continued, or a new agent that has not worked on any other variant (an agent that has seen another variant
carries that look into this one). Do not fix the choice in advance; it need not be the same for every variant; the
differences it brings are welcome. Whoever takes a step gets that variant's order, brief file, role file and
folder, the plan once there is one, and nothing from the other variants, plus a message for the step:

- **Redo the plan**: the reasons the plan was sent back; "rethink the named parts and keep the rest unless
  they require changing it". Check the redone plan as in section 4, against the current plans; no variant is
  built until all plans pass.
- **Build** (the go-ahead): the plan is approved, as it is or with the changes named; the answers to its
  questions; the new asset files, if any; "skip the plan step and build it now; the order's final report
  applies".
- **Fix**: this variant's `audit` report and copy changes; "fix these in the page already built in your
  folder; do not rebuild from the base; skip the plan step; the order's final report applies to the fix";
  where the page and the plan differ, the page stands.
