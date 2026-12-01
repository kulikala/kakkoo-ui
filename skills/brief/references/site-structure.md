# Site structure, navigation and architecture

Use this file to write the site structure, navigation and architecture into the brief's technical rules
(`brief-contents.md`, section 11). They stop at which pages exist, how the pages link and how the site is
built. What goes inside the home page and in what order is set by the page sections (`brief-contents.md`,
section 4); for direction variants, the order is each designer's.

## 1. Pages

The brief's scope (`brief-contents.md`, section 10) decides which pages are built. Consider each of these,
and for one not built, say what does its job instead:

| Page | Its job | When needed | If not built |
|---|---|---|---|
| Home page | Covers what the page sections say and holds the main call to action | Always | - |
| Destination of the call to action | Receives the action; without an input form, tells the reader how to reach the client | When the action needs a page of its own | The call to action leads to an existing destination |
| Entrance for existing users | Lets current users sign in without getting in the way of new readers | When the product has user accounts | A link to the existing sign-in |
| Questions and answers | All the questions readers have that the home page has no room for; the home page carries a selection | When readers have more questions than the home page can answer | The selection on the home page |
| Legal pages | The legal notices the site must carry for its market and for what it offers | Per the client's legal side | Links to existing notices, or the notices in the footer |

Which legal notices apply is for the client's legal side to confirm. When it cannot be reached, the
orchestrator drafts the list, writes it into the scope as placeholder pages or footer entries, and reports
it to the caller as unconfirmed.

## 2. Navigation

- **Header**: the brand, leading back to the home page; the sign-in entrance when there is one; the main call
  to action. Keep in-page links to the home page's sections few. The header is the same on every page,
  except that the destination of the call to action and the sign-in page may carry a reduced one. It
  collapses into a menu on phones and does not overflow at any width.
- **Footer**: the company and its address, links to every page including the legal notices, related sites,
  and the copyright notice. The same on every page.
- **Main call to action on the home page**: reachable on the first screen and again where the reader
  finishes reading.
- **A stage before the full launch**, when the scope says to mention it, stays less prominent than the main
  call to action.

Calls to action:

- Keep one main call to action: the one action the page exists to bring about. A secondary one is a way out
  for readers who cannot take the main one.
- When success is an impression and trust (`../../kakkoo-ui/references/site-kind.md`, section 1), the site
  may have no main call to action; the header and the end of each page lead to where the visitor goes next
  instead.
- When a destination is not fixed yet, the brief names a provisional one (`brief-contents.md`, section 3),
  and the order asks the designer to list every provisional link in the final report, so each can be replaced
  at release. An
  empty link fails the reader who presses it.
- Near each call to action, say in a few words what happens after pressing it, so the reader knows what they
  are committing to.

## 3. Architecture

Use the project's stack when it has one; otherwise one HTML file per page. Whatever the stack:

- **The served HTML holds all the copy.** Every page as served, before any script runs, contains all its
  words, so it reads when scripts fail and the copy check can read it.
- **Copy in one place.** On a page built as one file, the copy is written in that file. When the stack puts
  pages together from parts before serving, keep all copy in one content file keyed by section, and let the
  parts add no words of their own, so a wording change is made in one place.
- **Names match one to one**: a section's id and its in-page link use the same name, and so do its file and
  its key in the content file when the stack has them.
- **Shared parts**: the parts every page repeats are the same on every page. When the stack puts pages
  together from parts, build them once; otherwise repeat them identically in each page file, so the served
  HTML still holds their words.
- **Variants use the same file names** (the skill `variants`, section 2); for direction variants that covers
  the shared parts and the other pages, while each variant's home page sections and their names are its own.
- **Semantic HTML**: header, nav, main, sections labelled by their headings, footer; one h1 per page.
- **Structured data in the page head and a plain-text summary of the site for agents**, when the scope
  includes them, state the same facts as the
  page copy.
