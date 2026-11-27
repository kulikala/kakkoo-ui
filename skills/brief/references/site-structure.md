# Site structure, navigation and architecture

Use this file to fill the brief's site structure and architecture sections (`brief-contents.md`, items 12
and 13). These sections are shared by every designer and every variant, so pages and variants can be compared
and swapped. They stop at the pages, how the pages link, and how the site is built; what goes inside the home
page is set by the page sections (the skill `brief`, section 6) or, for direction variants, left to each
designer.

## 1. Pages

A landing page is a home page that the reader reads through and acts on, plus pages that receive the action
and back up trust. Choose the pages the project needs:

| Page | What it is for | When it is needed |
|---|---|---|
| Home page | Takes the reader from their problem to what they gain, the product, how to start and the action. Holds the main call to action | Always |
| Destination of the call to action | Receives the action. When the project has no form, it tells the reader how to reach the client | Always |
| Entrance for existing users | Lets current users sign in without getting in the way of new readers | When the product has user accounts |
| Questions and answers | All the questions the home page has no room for; the home page carries a selection | Recommended |
| Legal pages | The legal notices the site must carry for its market and for what it sells. Which apply is for the client's legal side to confirm | Always; which ones, per legal |

## 2. Navigation

- **Header**: the brand, leading back to the home page; the sign-in entrance when there is one; the main call
  to action. Keep in-page links to the home page's sections few. The header is the same on every page,
  collapses into a menu on phones, and does not overflow at any width.
- **Home page**: the main call to action is reachable at least on the first screen and where the reader
  finishes reading. Near it, answer what readers worry about before pressing.
- **Other pages**: the same header; each page keeps to its own purpose. The destination of the call to action
  and the sign-in page may carry a simpler navigation.
- **Footer**: the company and its address, links to every page including the legal pages, related sites, and
  the copyright notice. The same on every page.
- **A release stage** before the full launch is mentioned once and quietly.

Calls to action:

- Keep one main call to action: the one action the page exists to bring about. A secondary one is a way out
  for readers who cannot take the main one.
- When a destination is not fixed yet, choose a provisional one and record where to replace it at release.
  An empty link fails the reader who presses it.
- Near each call to action, say in a few words what happens after pressing it, so the reader knows what they
  are committing to.

## 3. Architecture

Use the project's stack when it has one. When it has none, choose one stack for all pages and variants that
runs without a build step, so each variant can be served and compared as it is. Whatever the stack, keep
these rules; they let the orchestrator check the copy and swap variants:

- **One file layout for every variant**: the same file names, shared parts for what every page repeats, one
  file per home page section, and one file per other page; pages of the same form may share one.
- **All copy in one content file**, keyed by section. Templates add no words or symbols of their own, so the
  copy check reads one file and a wording change is made in one place.
- **Names match one to one**: a section's id, its file name, its key in the content file and its in-page
  link are the same name.
- **Readable without JavaScript**: the content file, the structured data in the page head and a plain-text
  summary of the site for agents can be read without running scripts. The structured data and the meta
  description state the same facts as the content file.
- **Semantic HTML**: header, nav, main, sections labelled by their headings, footer; one h1 per page.
- **The quality floor and allowed external sources** come from the technical rules (the skill `brief`,
  section 6; the defaults in `brief-template.md`).
