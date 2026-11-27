---
name: refine
description: Finish a built landing page or marketing website (LP/HP) after the client has seen or touched it - turn the client's impressions ("too dark", "twitchy", "unstable on my phone", "make it bigger", "doesn't sound like us") into measurable criteria, fix them, and tell the client what each fix trades off. Covers colors, copy, the size of motion, scroll pacing and stability on real phones. Use for a feedback round on an existing page whose structure and look stay; when the feedback asks for a new structure or look ("it's boring", "make it bolder"), use bolder; for a review without client feedback, use audit; for app UI, use app-ui.
---

# Refine an LP/HP from the client's feedback

A page that looks finished to its builder meets the client's eyes and thumb. The client reacts with
impressions, not specifications, and judges the page against what they know: their own brand colors, their
own words, their own phone. Refining means translating each impression into something measurable, fixing it
toward the client's reference points, and showing what each fix costs.

When the skill `modern-web-guidance` is available, use it before writing or changing HTML, CSS or
client-side JavaScript: it holds current web platform practice that model training lags behind. It decides
how each effect is built within the project's technical rules; the criteria and rules here decide what changes. Pass the same instruction to any builder you hand criteria to.

## 1. Turn each impression into a criterion

Before anything is changed, rewrite each piece of feedback as what changes, in which direction, and how it
will be checked. Hand builders the criterion, not the client's word, because one word is read in as many
ways as there are builders. Tell the client how their words were read, so they can correct the reading.

| The client says | Criterion to work to |
|---|---|
| It reacts too sharply ("twitchy") | A fixed small scroll moves the main element less than before (longer moving stretches or shorter motion), and no jitter when touched |
| It is unstable on my phone | Inertial swipes show no reversal of direction and no catch |
| It stops too long | Shorter holds, the distance given to moving stretches |
| It is dark | Dark surfaces in a mid tone of the brand color; more brand-colored area |
| Make the motion bigger | Moves, zooms, rotations large enough to follow by eye, each showing the content |
| It doesn't sound like us | Copy back to the client's own wording, changed only where a rule requires |

The ways to reach a criterion (keep or drop snapping, which easing) may be left to the builder. Changing the
easing changes the sensitivity number on its own, so when the easing changes, take the baseline again with
the new easing before judging the other fixes.

Before changing anything, find out the page's intensity level (from its brief, or ask the caller; a page with
no stated level is judged at full strength) and take the baseline: run the measuring script of the skill `audit`
with `--gestures` and `--sensitivity` on the page as it is, without fixing anything yet, so every "less than before" has a before. Use a new output folder
for each run (for example `baseline/` and `after/`), so old screenshots are not taken for new ones.

## 2. Colors from the client's brand

Dark, material-like palettes (steel, concrete) can be tidy and still read as "dark" to a client who is used to
seeing their own color; a page with little of it does not feel like theirs. When the client has brand colors
and the palette was chosen for material or mood:

- Take the base colors from what the client already has (an earlier page, the logo, CSS variables); do not
  invent new ones.
- Replace near-black surfaces with a mid tone of the brand color, keeping their role (separating,
  emphasizing) while the page gets lighter.
- Make light surfaces a white and a pale tint that carry a little of the brand color, alternating, instead of
  neutral grays.
- Recalculate text contrast after the change; secondary text is the first to fall short on lighter surfaces.
- On a level 2 page that gathers color in one showpiece (see the skill `variants`), the client's "dark"
  counts as asking to drop that cap. On a level 1 (still) page the restraint is the design: ask the client
  whether the still version should change its palette before changing it. When the palette changes, record the new palette where the page's palette is
  written (the visual direction section of a variant's brief, otherwise the brand rules or the project's
  design notes) and apply it to every variant the client compares.

## 3. Copy in the client's own words

Clients remember their own manuscript. A sentence rewritten for readability reads as someone else's, even
with the same content. When refining:

- Return to the client's wording and change only what breaks a copy rule (banned words, register, sentence
  endings), as little as possible.
- Keep a table of original and changed sentences and use the same changes in every variant, so differences
  between variants are not mistaken for differences in content.
- Ask the client about any change that makes a claim stronger than the original.
- Report elements of the manuscript left out of the page (a heading in another language, a label too long for
  its place) with the reason.
- Polishing tools for the page's language conflict with returning to the client's words; use them only to
  find what breaks a rule.

## 4. Motion and scroll

Fix the size of motion, pacing, touch behavior, in-page links and pinned-stage overflow by the rules in the
skill `direction`, `references/scroll-motion.md`.

## 5. Check, then tell the client the trade-offs

Run the skill `audit` again with the same options after the fixes and compare with the baseline, and look at screenshots taken after
the fix, not before. A simulated swipe is not proof of stability on a real phone; say so when reporting.

One fix tends to raise another complaint: longer holds make the page react more sharply; shorter holds make
key moments harder to stop on. Tell the client what each fix trades off and let them decide the balance by
touching the page on their own device; jitter under the finger is theirs to judge, not something the
script measures.
