# Direction variants that actually differ

Asking one designer for three versions gives one idea in three colors. Asking three designers with the same
brief gives the same: they read the same headlines, layout hints and earlier version, and converge on them.
Versions differ when the designers differ (in craft, in what they grew up looking at, in what they refuse to
do) and when the shared part of the brief leaves the look to them.

Direction variants are built at level 3 (see `intensity-levels.md`) unless the caller names a level; all
variants use the same level.

## 1. Give each designer a craft, not a style

Choose one craft of communication per variant, each from the reader's world and each going after a different
effect. Style labels (minimal, editorial, brutalist) do not split the set: each designer falls back on the
web's usual patterns under the label.

For each designer, write a role file. It replaces the persona at the start of the order (section 7); the
designer's plan (section 4) becomes that variant's direction:

- **What they have made for twenty years**: a craft, not a job title. For example, for a page selling a
  scheduling app: airport departure boards and wayfinding signs; the infographics pages of a daily newspaper;
  concert posters set in large type.
- **What they grew up looking at**: three concrete things, so the designer has something to draw from.
- **What they go after**, in one word or phrase, different for each designer (seen at a glance; read and
  compared; remembered by its shape), with a sentence on what their page could look like in their craft's
  terms. Crafts alone may still converge on one layout, such as a photo beside a headline.
- **What they refuse**: three or four patterns that are not their way, usually the moves the other designers
  rely on. Refusals remove the easy exits, so each designer has to solve the page in their own craft.
- **How they work**: one version only; push the look to their own side within the shared brief instead of
  aiming at the middle; describe choices by what is done ("headings in a condensed heavy sans at 96px"), not by
  adjectives ("modern", "clean"); never open another variant's folder.

When the caller names the roles, use them as given; change them only when the caller asks. Examples of crafts
for other kinds of page:

- a restaurant: the menu photographer / the shopfront and signboard maker / the chalkboard writer;
- a public service's procedures: the counter clerk / the editor of the town newsletter / the public signage
  designer;
- B2B software: the writer of operations manuals / the trade-show panel designer / the author of sales
  proposals.

## 2. Share the what, who and why; leave the how

For direction variants, the shared brief (the skill `variants`, section 2) holds only:

- the product, the readers and their problem, in facts;
- the key message: the idea the reader should keep, in one or two sentences, marked as meaning to convey, not
  wording to use (two designers given a sentence will both make it the headline);
- the facts the reader may be told, in place of approved copy (each designer writes their own words from
  them), plus the copy rules and the stance: whose voice
  speaks and who is the subject (an LP speaks from the reader's side, not the maker's);
- what the page must cover, without the order or layout of the home page's sections;
- the call to action and what happens after it;
- the brand rules the client fixed (logo use, a required brand color), the assets, the patterns not to use;
- the list of pages and how they link, the technical rules and the quality floor.

Leave out headlines, the order and layout of the home page's sections, sizes, colors and fonts beyond the
fixed brand rules, the earlier version's screens and the client's taste. Check each line of the brief: if it
could be copied straight into a headline, a layout, a color or an order, it is "how"; remove it. Quote the
client's words about the goal and the strength as the skill `brief` says, but leave out whole sentences about
the look (colors, references, "like X").

When the page has layers (for example a company's idea, its products, the item being sold), write them as separate layers and say where each is told, or every variant will lead with the
narrowest one.

## 3. Start from a neutral base

The skill `brief`, section 2, says why an earlier version is not handed over. For direction variants, give
every designer the same blank base instead: the page's HTML shell, its build and serve setup, the images,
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
any color they are shown. Collect the image requests of all designers and supply one shared set from the assets the brief allows (the skill
`brief`, section 4), and answer requests for other pictures with "draw them in code"; do not make different
pictures for each variant.

## 5. Check the words against the facts

The orchestrator's copy check (the skill `brief`, section 6) matters more here, because each designer writes
their own words, and designer-written copy tends to add facts that are not in the facts list. Read every visible sentence of each variant against the facts list.
Also look for words whose referent is outside their block ("this approach" pointing at the previous section),
words from the maker's workflow ("to be confirmed"), and sentences whose subject is missing. Show the list of
proposed changes to the caller before sending it to the designers when the caller can be reached; otherwise
send only the sentences that go beyond the facts list and report the rest.

## 6. A reviewer who planned nothing

Have one reviewer who took no part in planning read the variants, their screenshots and the `audit` reports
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

- Replace the opening "You are a world-class ..." sentence with the designer's craft from the role file, and
  put the role file first under "Read first".
- In "Read first", replace the copy-source item with: "Facts list: <section: facts>. Write all copy yourself
  from these facts only; do not invent claims, testimonials, track records, numerical effects or prices, and
  do not use the banned words in <section: copy rules>."
- Where the order and its required strength section say to keep the content and order of the page sections,
  keep only the content: the order of the home page's sections is the designer's.
- Add: "Build from the neutral base already in your working folder."
- Add: "First write only the plan (the items in section 4) to <plan file> in your folder, report it and stop."
  Run each designer as a subagent that can be continued; after reviewing the plan, continue the same
  subagent with the answers and the go-ahead to build, so it keeps its role and its plan.
