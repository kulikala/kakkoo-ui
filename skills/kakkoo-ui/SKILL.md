---
name: kakkoo-ui
description: Entry point of the kakkoo-ui skills. Use when asked to make, redesign, strengthen, brief or review a landing page, product page, campaign page, corporate or service homepage or other marketing website ("make a landing page", "the page feels flat", "make it bolder", "AI-looking"), or a screen whose kind is not yet clear. It first decides whether the target is a marketing page (a landing page or a marketing website) or an app UI (screens where people do tasks), then hands the work to the kakkoo-ui skill for that case. Not for docs, articles or help pages.
---

# kakkoo-ui: classify the target, then route

Marketing pages and app screens need opposite treatment. A landing page or homepage succeeds when the visitor
remembers the product and acts, so it needs boldness, and restraint rules hold it back. An app screen succeeds
when people finish their tasks quickly and without mistakes, again and again, so the same restraint rules are
right for it. Deciding which kind of target is in front of you comes before any design choice.

## Decide: marketing page or app UI

Judge by what success means for the person on the page.

- **Marketing page** (a landing page or a marketing website): the visitor should understand and remember the product and take a step (inquire, sign up, buy,
  call). Product and service landing pages, campaign pages, corporate and service homepages, pricing and
  feature pages, event pages.
- **App UI**: the user does work on the screen, often repeatedly. Dashboards, admin panels, settings, data
  tables, editors, multi-step forms, onboarding and empty states inside the app.
- **Out of scope**: pages meant mainly to be read (documentation, articles, help centers). Say so to the
  caller and do not apply either policy.

Signals, in order of weight:

1. What the caller says the page is for and who looks at it.
2. The code and content: public routes with marketing copy and a call to action point to a marketing page; routes behind
   login, data fetching, tables, forms that change records and navigation between work areas point to app UI.
3. Words in the request: "LP", "landing page", "homepage", "site", "bolder", "impact" lean toward a marketing page; "dashboard",
   "admin", "screen", "form", "settings" lean toward app UI.

Edge cases: a page that sells the product and shows app screenshots is a marketing page. A sign-up page reached from the marketing
site is a marketing page up to the form; the app after login is app UI. A product with both gets both, each part with its
own policy, and the boundary (which routes belong to which) is stated before work starts.

When the signals conflict and the caller is reachable, ask one question that settles it (what the visitor
should have done when they leave the page). When the caller cannot be asked, choose by signal 2 and state the
choice and its reason in the result.

## Route

| The work | Skill |
|---|---|
| Marketing page: another agent (a design subagent) will build it, and you write its request | `brief` |
| Marketing page: you build it yourself, new or with new content (at full strength, or at a stated lower level) | `direction` |
| Marketing page: redesign an existing page, keeping its content (copy, facts, order, working parts) | `bolder` |
| Marketing page: several versions to choose from (levels of motion, visual directions) | `variants` |
| Marketing page: the client has seen the page and gave feedback ("dark", "twitchy", "unstable on my phone") | `refine` |
| Marketing page: review a built page (file or URL) | `audit` |
| App UI: build, fix or review screens | `app-ui` |

Several can apply in sequence: `direction` or `brief` to build, then `audit` on the result.

Before the work, tell the caller which kind you decided and which skill you are using.
