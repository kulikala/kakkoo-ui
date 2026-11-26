# Direction variants that actually differ

Asking one designer for three versions gives one idea in three colors. Asking three designers with the same
brief gives the same: they read the same headlines, layout hints and earlier version, and converge on them.
Versions differ when the designers differ (in craft, in what they grew up looking at, in what they refuse to
do) and when the shared part of the brief leaves the look to them.

## 1. Give each designer a craft, not a style

Choose three crafts of communication that exist in the reader's world, each going after a different effect.
Style labels (minimal, editorial, brutalist) do not split the set: each designer falls back on the web's
usual patterns under the label.

For each designer, write a short role definition (one file per designer, read before anything else):

- **What they have made for twenty years**: a craft, not a job title. For example: the step pages of machine
  manuals and station transfer signs; the spec tables and captioned figures of an industrial catalog; the
  large boards and safety slogans on a factory wall.
- **What they grew up looking at**: three concrete things, so the designer has something to draw from.
- **What they go after**, in one word or phrase, different for each designer: not getting lost; reading and
  comparing; seen at a glance from across the room.
- **What they refuse**: three or four patterns that are not their way, usually the moves the other two rely
  on. Refusals remove the easy exits, so each designer has to solve the page in their own craft.
- **How they work**: one version only; push the look to their own side within the shared brief instead of
  aiming at the middle; describe choices by what is done ("headings set in a condensed heavy sans at 96px"),
  not by adjectives ("modern", "clean"); never open another variant's folder.

Crafts alone may still converge on one layout (for example, a photo beside a headline). Add to "what they go
after" a sentence on what their page could look like, in their craft's terms.

When the caller names the roles (from an article, an earlier project or their own idea), use them as given;
change them only when the caller asks. Examples of three crafts for other kinds of page:

- a restaurant: the menu photographer / the shopfront and signboard maker / the chalkboard writer;
- a public service's procedures: the counter clerk / the editor of the town newsletter / the public signage
  designer;
- B2B software: the writer of operations manuals / the trade-show panel designer / the author of sales
  proposals.

## 2. Share the what, who and why; leave the how

The shared brief (the skill `variants`, section 2) holds what every variant must agree on. For direction
variants, keep it to:

- the product, the readers and their problem, in facts;
- the key message: the idea the reader should keep, in one or two sentences, marked as meaning to convey, not
  wording to use (two designers given a sentence will both make it the headline);
- what the reader may be told (the facts list), the copy rules and the stance: whose voice speaks and who is
  the subject (an LP speaks from the reader's side, not the maker's);
- the call to action and what happens after it;
- the list of pages and how they link, the technical rules and the quality floor.

Leave out headlines, the order and layout of sections on the home page, sizes, colors, fonts, the earlier
version's screens and the client's taste. Check each line of the brief: if it could be copied straight into
a headline, a layout, a color or an order, it is "how"; remove it.

When the page has layers (a theme for the whole page, a product that realizes it, the first release of that
product), write them as separate layers and say where each is told, or every variant will lead with the
narrowest one.

## 3. Start from a neutral base

Give every designer the same blank base: the page's HTML shell, its build and serve setup, the images, plain
placeholder sub-pages and a neutral stylesheet (black, white and grey only), with the home page's content
area empty. Do not copy the current site into the variants: its colors, components, layout and words remain,
and all three variants lean toward them. Each designer gets a copy of the base in their own folder.

## 4. Plan before building, and answer only facts

Have each designer first write a plan, without code: one line of concept; colors with hex values, roles and
the contrast of body text; fonts with weights and the type scale; the home page's sections with their
headlines and button labels in the designer's own words (facts from the facts list only); a wireframe per
section; the first screen at phone and desktop size; who the version speaks to and who it does not; how the
refusals are kept; questions about facts (up to five) and image requests.

The orchestrator reads the three plans before building starts and sends back any plan that speaks from the
maker's side, loses the key message, breaks the stance or the copy rules, or looks like one of the others
(compare structure, words and the treatment of images, not only colors and fonts). Headlines are not checked
for wording.

The orchestrator answers only questions of fact and background, never questions of look ("which color is
better?"), and gives no example colors from the earlier version or the brand (say only that the logo is not
recolored). Collect the image requests of all three designers and supply one shared set; do not make
different pictures for each variant.

## 5. Check the words against the facts

Designers who write their own copy add facts that are not in the facts list: years in business, process
steps, "coming soon". When the builds are done, read every visible sentence of each variant against the facts
list and send back anything not in it. Also look for words whose referent is outside their block ("this
approach" pointing at the previous section), words from the maker's workflow ("to be confirmed"), and
sentences that cannot be translated because their subject is missing. Show the list of proposed changes to
the caller before sending it to the designers.

## 6. A reviewer who planned nothing

Have one reviewer who took no part in planning read the variants without changing anything (a read-only agent
type) and without reading the designers' plans, so the authors' explanations do not come first. In this
order:

1. Are the variants actually different, or one idea in several colors?
2. Does any sentence go beyond the facts list?
3. Requirements (key message, sections, the call to action on the first screen, the quality floor); a variant
   that fails them fails, however good it looks.
4. Readability (body size, line spacing, contrast, on phones especially).
5. Consistency (number of colors and fonts, units of rules, corners and spacing).
6. What only this variant can say, and whether it works on the reader.
7. Cost of building it out against its effect, and whether it survives final screens and copy.

The reviewer also measures, not only looks: run the skill `audit`'s script on each variant (screenshots show
only the widths that were shot). The reviewer reports, per variant, take / take with conditions / drop (drop
only for failed requirements), two strengths and two weaknesses with section and width, a ranking with
reasons, which parts of which variant to combine if combining, and problems common to all three (which point
back to the brief or the copy).

The ranking is advice that the client sees next to the variants. Only requirement failures are fixed and
reported as failures; differences of taste stay, because they are what the client is choosing between.
