---
name: kakkoo-ui
description: Entry point of the kakkoo-ui skills. Use when asked to make, redesign, strengthen, brief or review a website or one of its pages - a landing or sales page, a campaign or event site, a product or service site, a corporate, brand or careers site, a portfolio, a homepage ("make a landing page", "redo our corporate site", "the page feels flat", "make it bolder", "AI-looking") - or a screen whose kind is not yet clear. It first decides, page by page, whether the target is a website page or an app UI (screens where people do tasks), then hands the work to the kakkoo-ui skill for that case. Not for documentation, articles or help centers on their own.
---

# kakkoo-ui: classify the target, then route

Website pages and app screens need opposite treatment. A website page succeeds when the visitor understands
and remembers what the site presents and, when the page asks for one, takes a step. It needs boldness, which
restraint rules hold back. An app screen succeeds when people finish their tasks quickly and without
mistakes, again and again, so the same restraint rules are right for it. Deciding which kind of target is in
front of you comes before any design choice.

## Decide: website or app UI

Judge each page by what it is for, not by the kind of site it sits in.

- **Website**: pages a visitor looks through to understand and remember what the site presents (a product
  or service, a company, a brand, its people, a place or an event) and, when the site asks for one, to take a
  step (inquire, sign up, buy, apply, book, attend). Landing and sales pages, campaign and event sites,
  product and service sites, corporate, brand and careers sites, portfolios.
- **App UI**: the user does work on the screen, often repeatedly. Dashboards, admin panels, settings, data
  tables, editors, multi-step forms, onboarding and empty states inside the app.
- **Pages meant to be read** (documentation, articles, news posts, help centers, investor documents, legal
  notices). Inside a website in scope, they are built and reviewed as `references/site-kind.md`, section 2,
  says. On their own, they are out of scope: say so to the caller and apply neither policy.

Signals, in order of weight:

1. What the caller says the page is for and who looks at it.
2. The code and content: public routes with copy that presents a product, a company or a brand point to a
   website; routes behind login, data fetching, tables, forms that change records and navigation between work
   areas point to app UI.
3. Words in the request: "LP", "landing page", "homepage", "website", "site", "corporate", "brand",
   "careers", "bolder", "impact" lean toward a website; "dashboard", "admin", "screen", "form", "settings"
   lean toward app UI.

Edge cases: a page that sells the product and shows app screenshots is a website page. A sign-up page reached
from the website is a website page up to the form; the app after login is app UI. A product with both gets
both, each part with its own policy, and the boundary (which routes belong to which) is stated before work
starts. A list, search or booking page on a website (open jobs, a schedule, a catalog) is a website page at a
calmer strength; it becomes app UI when the visitor signs in and works on their own records.

When the signals conflict and the caller is reachable, ask one question that settles it (what the visitor
should have done when they leave the page). When the caller cannot be asked, choose by signal 2 and state the
choice and its reason in the result.

## The kind of website

Websites differ in what counts as success, what their pages present, how often visitors come back, how long
the site lives and where visitors enter. The answers change the call to action, the material for pictures and
how strong each page of a site is. The website skills settle them first, with `references/site-kind.md` in
this skill's folder.

## Route

| The work | Skill |
|---|---|
| Website: another agent (a design subagent) will build it, and you write its request | `brief` |
| Website: you build it yourself, new or with new content (at full strength, or at a stated lower level) | `direction` |
| Website: redesign existing pages, keeping their content (copy, facts, order, working parts) | `bolder` |
| Website: several versions to choose from (levels of motion, visual directions) | `variants` |
| Website: the client has seen the pages and gave feedback ("dark", "twitchy", "unstable on my phone") | `refine` |
| Website: review built pages (file or URL) | `audit` |
| App UI: build, fix or review screens | `app-ui` |

Several can apply in sequence: `direction` or `brief` to build, then `audit` on the result. When a redesign
keeps the content of some pages and replaces it on others, use `bolder` for the kept pages and `direction` or
`brief` for the rest.

Before the work, tell the caller which kind you decided and which skill you are using.
