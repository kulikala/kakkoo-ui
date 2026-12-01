# The brief's content sections

`brief-template.md` gives templates for the brief's "required strength" and "assets" sections. This file
covers the other sections: what each holds and the mistakes in them that change the page. A designer who has
to guess the project's purpose, readers or call to action builds a page that may look strong and still fail
the project. Read this file when writing a brief for one designer, for intensity variants or for direction
variants. Below, `direction-variants.md` means `../../variants/references/direction-variants.md`, and `site-kind.md`
means `../../kakkoo-ui/references/site-kind.md`.

## Sections and what they hold

Number the sections, so the order (the message that starts the designer) can refer to them by number. The
templates refer to sections by these names; merge or split the items inside a section as the project needs.
Variants add sections of their own: a "patterns not to use" section for all variants and a "visual
direction" section for intensity variants (the skill `variants`, section 2), and a concept section for
direction variants (the end of this list). Number them after the list's sections, in the same place in every
variant's brief, so the other sections keep the same numbers across variants. Section numbers in these
reference files are the list's item numbers.

1. **Product and readers**
   - *Overview*: what is being made, new or a redesign, for which product, for whom, and what kind of site, with the
     answers in `site-kind.md`, section 1.
     Say first where the product sits: the brand, the product line, then this product.
   - *Client and brand*: what the client does, its main business, its position in the market, its brand idea.
   - *The readers' situation*: the readers' work as it is now and the problem in it, in facts and numbers.
     Keep the client's internal matters and how the project got here out of the brief: the designer would
     build them into the page.
   - *Readers*: one row per kind of reader: who they are, whether they decide or use, what they already know
     and do not know, and their problem. The reader who gathers information is often not the one who decides,
     and each needs their own row.
   - *Product and strengths*: what changes in the reader's work, not a list of features; the strengths
     compared with the alternatives the reader has now, competitors and the current way of working alike.
2. **Facts**: every fact the reader may be told, customers' views and track record included, as bare facts
   rather than sentences ready to paste. A designer who lacks facts fills the gap with vague or invented
   claims. The client's intentions, meaning how the client wants the product to be seen, are not facts:
   write them in the overview as the reason for the page, marked as not to be stated on it. For one
   designer, long facts may sit in a separate file the brief points to; for variants, keep them as a section
   of each variant's brief, so each designer reads one file and answered facts are added in one place.
3. **Goal and message**
   - *Goal*: the action, or the impression, the page should bring about, how success is measured and, when there are several
     goals, their priority. Unranked goals leave the designer to rank them, and each designer ranks them
     differently.
   - *Key message, stance and layers*, as defined in `direction-variants.md`, section 2. Mark the key message as meaning to convey, not wording.
   - *Calls to action, or where the visitor goes next, and what follows*: one row per action: main or secondary, who takes it, where it leads,
     what happens after it, and the provisional destination for any destination not fixed yet.
4. **Page sections**: what the page must cover, including answers to what readers worry about before taking
   the action or moving on. For one designer and for intensity variants, also their order (the skill `brief`, section 6);
   for direction variants, content only.
5. **Arrival and viewing**: where visitors come from, on which devices and in what situation they read,
   whether they come once or come back, and which pages they can enter on.
6. **Copy rules**: the voice in a few adjectives; what the copy must not do, each as a principle with its
   reason; the project's other copy rules (the skill `brief`, section 6). End with a glossary: the readers'
   own terms for things, and the words not to use, each with its reason.
7. **Brand rules**: what the client fixed about the brand.
8. **Assets**: from `brief-template.md`.
9. **Required strength**: from `brief-template.md`. For a site whose pages differ in strength, one subsection
   per strength used, each naming its pages; calmer pages and pages meant to be read follow `site-kind.md`,
   section 2. For variants, per variant from the skill `variants`, `references/intensity-levels.md`.
10. **Scope**: the pages and functions to build, with each page's strength and expected length in screen
    heights (`site-kind.md`, section 2); what is out of scope, both content not to show and functions
    not to add; how a stage before the full launch is mentioned on the page, if there is one; whether the site
    carries structured data and a summary for agents.
11. **Technical rules**: the site structure, navigation and architecture (`site-structure.md`) and the rest
    of the technical rules in the skill `brief`, section 6. The quality floor (widths without horizontal
    overflow, minimum font and tap-target sizes, contrast, behavior under reduced motion) lives here; when
    the project sets none, use the defaults in `brief-template.md`.
12. **Evaluation criteria**: how the page is judged. The quality floor and the check of the copy against the
    copy source (for direction variants, the facts) are judged at delivery; the goal's measure is judged after release.

For direction variants, add a concept section: what the page argues, for whom and why now,
written from the overview, the readers' situation and the goal. The plan is the "goal and message" and
"page sections" sections themselves; the order's "concept and plan sections" (`direction-variants.md`,
section 7) points to the concept section and to those two.

## What the content sections leave to the designer

How the page looks is the designer's, except what the skill `brief` (sections 3-6), the brand rules and, for
intensity variants, the visual direction section fix. For direction variants, what is withheld from the
designers is in `direction-variants.md`, section 2.

## Mistakes that change the page

- **Leading with features.** An overview that opens with the product's functions makes the page a list of
  functions. Open with where the product sits and who reads the page.
- **Merging layers.** When the page has layers, from a theme for the whole page down to the specific item
  being sold, write each layer separately and say on which page it is told. A key message taken from the
  narrowest layer becomes the headline of every version, and the theme is lost.
- **Defining the concept by one feature.** A concept defined by one concrete benefit shrinks into that
  benefit. State the concept as an idea and put concrete benefits under product and strengths.
- **A key message written as a headline rule.** A rule about what the main heading must say gives every
  designer the same heading. Give the idea the reader should keep.
- **The client as the subject.** Copy whose subject is the client and what it offers reads as an advertisement.
  State the stance: the page speaks from the reader's side.
- **A solution instead of the problem.** In the content sections, a named solution fixes one answer; the
  reader's problem leaves the designer to find a better one. The page form and the asset rules of the skill
  `brief` (sections 3 and 4) are named on purpose and are not this mistake.
- **A voice given as adjectives alone.** Each designer reads adjectives differently; add the stance.

## Checking a delivered page against these sections

Before the checks in the skill `brief`, sections 6 and 7, check that the page speaks from the reader's side,
that the key message comes across, and that it keeps the stance and the copy rules. For direction variants,
the plan review in `direction-variants.md`, section 4, makes these checks before building, and they are made again on the built page.
