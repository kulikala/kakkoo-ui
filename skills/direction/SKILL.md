---
name: direction
description: Build or redesign a landing page or marketing website (LP/HP) with impact yourself, when no design subagent is used. Fixes a direction that belongs to this product only, the page's form and a plan of its parts before any code, then builds and checks the page by looking at it. When another agent builds the page, use brief; for several versions to choose from, use variants; to strengthen an existing page while keeping its content, use bolder; for app UI, use app-ui; when the kind of target is not yet clear, use kakkoo-ui.
---

# Build an LP/HP with impact yourself

A page built without a direction drifts to the average of every page the model has seen: a centered headline
and button, three icon cards, a gradient. The way out is to decide, before writing code, what makes this page
belong to this product only, and then to build boldly inside that decision.

To build a single page at a lower intensity (a still page, or a scrolling page with motion), use that level's
required strength, failure criterion and caps from the skill `variants`, `references/intensity-levels.md`, and
state the level when running `audit`. Otherwise the page is built at full strength as below.

The principles in the skill `brief` (sections 1-5: no caps on expression, no tracing of an earlier version
when redesigning, a named form and failure criterion, pictures drawn from the product, motion that explains
the product) apply in the same way when you are the
designer. Its section 6 rules that protect the reader (copy rules, accessibility, readable fallbacks, brand
rules the client fixed) are yours to keep as well.

## 1. Gather the facts

Collect what the page may say and show: the product and what it does, who reads the page and what they
struggle with, the call to action, the approved copy or the facts copy may be written from, the brand rules
(and the brand colors the client already uses: a page with little of them does not feel like the client's),
the assets (logo, screen captures, or the client's own photos when the product has no screen), and the technical constraints of the project. Copy stays within these
facts: no invented numbers, customers, testimonials or prices. When a fact the page needs is missing, ask the
caller or leave a visible placeholder that names the missing fact.

## 2. Write the direction

Write it down in a few lines before designing, so every later choice can be checked against it:

- **Product**: what it does, for whom, in one sentence.
- **The one thing to remember**: what the visitor should still recall the next day.
- **Character**: two or three words for the product's personality that would not fit its competitors.
  Words that fit any product ("clean", "modern", "premium", "innovative") give a page that fits any product.
- **World**: the place, materials and objects the product belongs to (the customer's industry, the parts of
  its own screens). Pictures and motion are drawn from here.
- **Signature**: one detail only this product's page would have, such as a motion that mirrors what the
  product does.

When the caller is reachable and the page is a redesign or the product is unfamiliar, show the direction and
wait for agreement before building; a wrong direction costs a whole build.

## 3. Name the form and plan the page

Name the page's form first. The default, and the strongest for impact, is a sequence of scenes (full-screen
steps), one idea each; another form may be chosen when it suits the product better, as long as it is named
and the failure criterion (a merely tidy, ordinary scrolling page) still holds. For each scene or part, plan what is seen, the one point the eye
lands on first, how the scene moves, and how it leads into the next. Keep the order of the page's content; a
section may take several scenes. The last scene or part gathers the eye on the call to action. Check the plan with
the swap test: if a scene or part would still work with another product's name in it, change it.

## 4. Build

Build within the project's stack and the technical rules (widths without horizontal overflow, minimum font and
tap-target sizes, contrast, reduced motion and a static fallback when scripts fail to load). Animate with
transform, opacity and clip-path so the layout does not shift. For motion that follows the scroll, read
`references/scroll-motion.md`: the size and meaning of motion, pacing, touch devices, in-page links and the
mobile address bar, overflow inside pinned stages, and animation code that survives a resize.

When the skill `modern-web-guidance` is available, use it before writing or changing HTML, CSS or
client-side JavaScript: it holds current web platform practice that model training lags behind. It decides
how each effect is built within the technical rules; the direction, the form and the rules here decide what the page does and how strong it
is.

## 5. Look, then fix

Screenshot the page one screen at a time down the scroll at a desktop and a phone width, and judge with your own eyes
whether the page is bold and whether it follows the direction. Fix what one look shows before looking again.
Then run the skill `audit` on the page before handing it over.
