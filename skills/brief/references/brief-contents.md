# The brief's content sections

The skill `brief` gives templates for the brief's "required strength" and "assets" sections. This file covers
the rest of the brief: the sections that tell the designer what the page is for. A designer who has to guess
the project's purpose, readers or call to action builds a page that may look strong and still fail the
project. Read this file when writing those sections, for one designer or for several variants.

## What the content sections hold

Cover these items, merged or split into sections as the project needs, and number the sections so the order
can point to them:

1. **Overview**: what is being made (new or a redesign), for which product, for whom, and what kind of page.
   Name the product's place first: the brand, the product line, then this product.
2. **Client and brand**: what the client does, its main business, its position in the market, and its brand
   idea.
3. **The readers' situation**: the readers' work as it is now and the problem in it, in facts and numbers.
   The client's internal matters and the history of the project belong to the orchestrator, not the brief:
   the designer would build them into the page.
4. **Goal**: the action the page should bring about, how success is measured and, when there are several
   goals, their priority. Unranked goals leave the designer to rank them, and each designer ranks them
   differently.
5. **Readers**: one row per kind of reader: who they are, whether they decide or use, what they already know and do not know, and their
   problem. The reader who gathers information is often not the one who decides, and each needs their own
   row.
6. **Product and strengths**: what changes in the reader's work, not a list of features; the strengths
   compared with the alternatives the reader has now, competitors and the current way of working alike; customers'
   views and track record when they exist. These are facts the reader may be told. The client's intentions
   (what the client wants the product to be seen as) go into the overview or the client section as the reason
   for the page, not into the facts, or the designer will state them as facts. When the facts are long, keep
   them in a separate facts file the brief points to.
7. **Key message and benefit**: one idea, with the reader as its subject, from the problem to what the reader
   gains and what follows from it. Write it as meaning to convey, not as a headline, and say so in the brief.
8. **Calls to action and what follows**: one row per action: main or secondary, who takes it, where it
   leads, what happens after it, and how any destination not fixed yet is handled until it is.
9. **Arrival and viewing**: where visitors come from, on which devices and in what situation they read the
   page.
10. **Tone and what to avoid**: the voice in a few adjectives; the stance (whose voice speaks and who is the
    subject); what the page must not do, each with its reason. Write what to avoid as principles; a list of
    banned words goes into the glossary below, with the reason for each.
11. **Scope and deliverables**: the pages and functions to build; what is out of scope, both content not to show and
    functions not to add; how a release stage before the full launch is handled on the page.
12. **Site structure and navigation**: the pages, what each is for, where visitors reach it from and where it
    leads, the header and footer, and where the calls to action must be reachable. See
    `site-structure.md`.
13. **Architecture**: the technology, the file layout, where the copy lives and how the page is split into
    parts. See `site-structure.md`, section 3.
14. **Assets**: the brief template's "assets" section (`brief-template.md`) and the skill `brief`, section 4.
15. **Evaluation criteria**: how the page is judged: the goal's measure, the quality floor, and the check of
    the copy against the facts. The orchestrator's review uses the same criteria.

Close with a glossary: the readers' own terms for things, and the words not to use, each with its reason. The
quality floor belongs in the technical rules; when the project has none,
use the defaults in `brief-template.md`.

How these items map onto the sections the skill `brief` names: the overview, client, readers' situation,
readers, and product sections are "product and readers"; tone and what to avoid, with the glossary, are the
copy rules, and a brand color or logo use the client fixed is a brand rule; site structure and architecture,
with the quality floor, are the technical rules.

## What to write and what to leave to the designer

The content sections say what the page is, for whom and why. How it looks (headlines, layout, sizes, colors,
fonts, the treatment of photos, the earlier version's screens, the client's taste) is the designer's, except
the brand rules the client fixed.

- **For one designer**, the orchestrator also writes the page sections with their content and order (the skill
  `brief`, section 6).
- **For direction variants**, the section order and anything that could be copied straight into a headline,
  a layout, a color or an order are withheld as well; `../../variants/references/direction-variants.md`,
  section 2, says what is shared and what is withheld, and defines the concept and the plan for the page.

## Mistakes that change the page

- **Leading with features.** An overview that opens with the product's functions makes the page a list of
  functions. Open with the product's place and its readers.
- **Merging layers.** When the page has layers, from a theme for the whole page down to the specific item
  being sold, write each layer separately and say on which page it is told. A key message taken from the
  narrowest layer becomes the headline of every version, and the theme is lost.
- **Defining the concept by one feature.** A concept given as an image or a keyword stays a concept; defined
  by one concrete benefit, it shrinks into that benefit. Put concrete benefits on the product's side.
- **A key message written as a headline rule.** A rule about what the main heading must say gives every
  designer the same heading. Give the idea the reader should keep; the wording is the designer's.
- **The maker as the subject.** Copy that speaks of what the maker brings next reads as an advertisement.
  State the stance: the page speaks from the reader's side.
- **Specifying means instead of the problem.** A named means fixes one answer; the reader's problem leaves
  the designer to find a better one.
- **Adjectives alone.** A tone given only as adjectives is read differently by each designer; add the stance
  and, when the client has them, the references the client gave.
- **Withholding facts.** A designer who lacks facts and numbers fills the gap with vague claims or invents
  them. Give every fact the reader may be told.

## Reviewing what comes back

When a plan or a page comes back, check, before headlines or looks:

1. It speaks from the reader's side, not as the maker's advertisement.
2. The key message comes across.
3. It keeps the stance, the tone and what to avoid.

Send back what fails these before building goes on. For direction variants, the plan review in
`direction-variants.md`, section 4, adds its own checks.
