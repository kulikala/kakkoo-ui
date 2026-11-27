---
name: brief
description: For a landing page or marketing website (LP/HP) that must have impact, write the brief and the order that an orchestrating agent gives a design agent (a subagent that designs and builds the page), so that the page does not come back tidy but flat. Covers what to drop from the request, how to ask for strength, which assets to allow, which rules the orchestrator keeps and which decisions the designer owns, and what to review after a bold page comes back. For several versions at different levels of motion or in different directions, use variants. When you build the page yourself, use direction; for app UI, use app-ui; when it is not yet clear which kind the target is, use kakkoo-ui.
---

# Briefs that get high-impact LP/HP from a design agent

Roles and terms used throughout:

- **Orchestrator**: the agent that loads this skill, writes the request, hands it to the designer and reviews
  what comes back.
- **Designer**: the design subagent that designs and implements the page, usually as one HTML file.
- **Client**: whoever asked for the page (the user, or the user's customer through the user).
- **Brief**: a file the orchestrator writes with the requirements: product and readers, page sections, copy
  rules, brand rules, assets, required strength (with the patterns to avoid), technical rules.
- **Order**: the message that starts the designer. It says who the designer is, quotes the client, points to
  the brief and the copy source, states what is wanted and how to check it.
- **Copy source**: the file whose approved copy the designer uses (an earlier version of the page, the
  project's approved copy, or the brief itself).
- **Scene**: one full-screen step of the page; the **scene plan** is which scenes the page has and how
  they connect.
- **Impact** (also "strength", "bold"): the visitor remembers this product the next day and takes the step
  the page asks for, because the page itself was striking, not merely tidy. The means asked for below, a
  sequence of full-screen scenes with motion like motion graphics, is the strongest default; another form may be named instead when
  it suits the product, as long as the request still names a form and a failure criterion (section 3).

How strong the page comes out depends more on the brief and the order than on the model. With the same model,
a request full of restraint rules returns a page that is tidy and forgettable; a request that names the page's
form, says what counts as failure and asks for motion that explains the product returns a page with impact.

The orchestrator's job here runs from writing the brief and the order (sections 1-6 below) to reviewing the
delivered page (the end of section 6, and section 7). When drafting, read `references/brief-template.md`: templates for the brief's "required
strength" and "assets" sections and for the order, with placeholders. For the brief's other sections, read
`references/brief-contents.md`: what each holds and the mistakes in them that change the page;
`references/site-structure.md` covers the pages, navigation and architecture within the technical rules. Numbers such as widths and font sizes come from the project's
technical rules. Write the brief and
the order in the language the orchestrator and the designer share (translating the template), keep the
client's words in their original language, and keep page copy in the page's language.

## 1. Remove the caps before asking for strength

A cap is a rule that limits how much expression is allowed, for example "weights 400-600 only", "one accent
color in one place", "motion is a single short fade on load", "strength from size and space, not decoration".
A designer who obeys caps produces a page that is correct and flat: the caps become the ceiling. When a request
carries both specific caps and an abstract call for impact, the specific caps tend to win.

- When impact is the goal, replace caps with a short list of patterns not to use, kept in the brief's
  "required strength" section and repeated word for word in the order (for several variants, the skill
  `variants` keeps it in one section that the orders point to): the visual clichés that
  make a page look machine-made (for example a blue-to-cyan gradient, glowing bands, a grid background, tiny
  letter-spaced labels above headings, rows of identical cards). Drop upper limits on type weight, color use
  and amount of motion.
- Design skills that set taste or fight clichés (lists of AI-look patterns, restraint rules for type and
  motion) bring their own caps. If the orchestrator loads one, or knows the designer will, put only its list of patterns to avoid into the brief, and tell the designer that its limits on
  weight, color and motion do not apply. Swapping one such skill for another does not lift the ceiling; the
  caps in the request do.
- Rules that protect the reader are not caps and stay: copy rules, accessibility, readable fallbacks
  (section 6). So do brand rules the client has fixed, such as logo use or a brand color; a style limit the
  client never asked for is a cap.

## 2. Do not hand over an earlier version as a base

This section applies when an earlier version of the page exists. Given its file, the designer inherits its
look as well as its words: the same fonts and color tokens, with motion added on top. Telling the designer
that the client found the earlier version dull does not prevent this.

- In the order, say outright: treat the earlier version as falling short, do not trace how it was built, and
  redesign from the scene plan up.
- If its copy is still wanted, name its file as the source of copy only: take the words and keep their
  meaning, and take nothing else from it. Without an earlier version, the copy source is whatever approved
  copy the project has, or the brief itself.

## 3. Ask by form and failure criterion, not by adjectives

Adjectives alone ("impactful", "dynamic", "silky motion") leave the page's structure unchanged: an ordinary
scrolling page with animation attached. Three things change the structure:

- **Name the form**, meaning the page's overall structure. For example: "a sequence of full-screen scenes
  (slides), one idea per scene; scrolling switches scenes like cuts in a film." Once the form is named, the
  designer starts designing each scene's picture and the transitions between scenes, such as pinned stages that
  the next scene wipes over.
- **Write the failure criterion.** For example: "a page that is merely tidy, or that reads as an ordinary
  scrolling page, has failed." Naming what counts as failure keeps the designer from falling back to the safe
  version.
- **Set the bar and forbid copying it in the same sentence.** "Beyond Apple's product pages" alone risks
  copying Apple's look; add "not by imitating that look, but with motion of its own that goes beyond it."
  Use the benchmark the client named; if none was named, the form and the failure criterion are enough.

Quote, verbatim in the order, the client's words that ask for the page and its strength (when the client
is the user's customer and the user relays them, the customer's words as relayed). When the orchestrator paraphrases them, the strength drops.

## 4. Limit the assets and have the pictures drawn in code

Allow only the logo and screen captures of the product (or, for a product without a screen, the client's own
photos; see the last point below), and have every other picture drawn in code (CSS, SVG, Canvas). Leave out
stock photos and illustrations, including illustrations of people.

- Without ready-made pictures, the designer builds its pictures from the product itself, for example the reader's
  problem drawn as a diagram of what goes wrong, or each user role shown by zooming into a different part of
  the same screen.
- List the raw material for those pictures in the brief's "required strength" section: parts that appear on the product's real screens
  (bars, rows, markers, labels, status colors) and physical objects from the customer's industry. Pictures made
  from the product stop working if the product name is swapped, so they do not read as generic.
- Screen captures (or the client's photos) carry the scenes: shown large, with zoom, pan and layering.
- When the product has no screen (a physical product, a venue, a service delivered by people, an event),
  real photos the client supplies of the product, the place or the people take the role of the screen
  captures. Stock photos and generic illustrations stay out either way.

## 5. Give every motion a meaning about the product

Write in the brief that each motion is chosen because it helps the viewer understand what the product does,
not as decoration. Give examples that mirror what this product does; for a tool that tracks work progress,
these could be scattered information gathering into one screen, a "now" line crossing a timeline and stopping,
or rows re-sorting into the order of work.

- A motion with a meaning does the explaining: the opening scene can show what the product displays before any
  text does, by drawing its key elements and then turning them into the real screen capture.
- Ask the designer to fix, for each scene, the one point the eye should land on first, and to lead the eye
  there with order, size and brightness. The last scene gathers the eye on the call to action.
- Add a swap test for both the orchestrator (while writing) and the designer (while designing): if a
  headline, scene or motion would still work with another product's name in it, push the direction harder.

## 6. Split what the orchestrator keeps from what the designer decides

With the roles split, the designer is free in expression while the rules still hold. Rules that protect the
reader do not get in the way of impact; caps do.

- **The orchestrator writes into the brief:** the product and its readers; the page sections, their content and
  order (a section may become several scenes); copy rules (the project's banned words, claims not to invent,
  what not to show such as prices or forms, the level of politeness); brand rules the client fixed; assets;
  the patterns to avoid; technical rules (for a standalone page: one file; inside an existing project or a site with several
  pages: the project's stack, the routes or pages in scope, and the shared parts not to change; then which
  external libraries and pinned versions may load, widths with no horizontal overflow, minimum font and
  tap-target sizes, contrast, behavior of interactive parts, and that the whole content is readable statically
  under reduced motion or when the libraries fail to load).
- **The designer decides:** the scene plan, the motion and which motions to use, the fonts, the colors (within
  the brand rules). Say in the order that these are the designer's to decide. When the client has brand
  colors, put them in the brand rules as the base of the palette: dark, material-like palettes chosen for mood
  tend to read as "dark" to a client used to their own color.
- **Motion that follows the scroll** has rules of its own that hold up on real phones (pacing, no position
  correction on touch devices, in-page links, overflow inside pinned stages, animation code that survives a
  resize): see the skill `direction`, `references/scroll-motion.md`, and add the ones that apply to the
  technical rules.
- **When boldness and a kept rule conflict, the kept rule wins** (for example a pinned scene that cannot fit
  44px tap targets or AA contrast): the designer finds another bold way rather than breaking the rule.
- **Ask the designer to look at its own result.** With whatever browser automation it has, it screenshots each
  scene partway through the scroll at a desktop and a phone width, judges with its own eyes whether the page
  has impact and belongs to this product, and fixes it until it does. This self-review tends to raise the level
  of the result.
- **After delivery, the orchestrator checks** the page against the content sections (the end of
  `references/brief-contents.md`), the copy against the copy source and the copy rules (banned
  words, invented claims), horizontal overflow, and the quality of the copy in the page's language, then runs
  the review in section 7.

## 7. Review the risks of boldness separately

Removing the caps loosens things that a restrained page keeps by default. After a bold page comes back, the
orchestrator reviews these separately (itself or through a separate review subagent), sends what is found back
to the designer, and repeats until nothing is left; a fix that would need a brief rule changed goes to the
client instead:

- **Page length and scroll positions.** Pinned scenes make the page long (dozens of screen heights), so
  in-page links land at the wrong offset and scrolling on phones gets heavy.
- **Narrow screens.** Fitting text and pictures into a pinned stage causes overlap and shrinking at narrow
  widths.
- **Drift from the brief's rules.** Check every place where copy was cut to fit a scene against the copy
  rules and the copy source, and check the page against the patterns to avoid and the brand rules in the
  brief.

The skill `audit` runs this review: its script measures page length and in-page links and takes the scroll
screenshots for the other checks, which are made by looking.
