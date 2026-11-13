# Scroll-driven motion: building it so it holds up in the client's hand

A scroll-driven page that looks good on a desktop right after it is built is often called dark, twitchy or
unstable once the client scrolls it with a thumb on a phone. These rules keep motion large, meaningful and
stable. They apply to level 2 and level 3 pages (see the skill `variants`) and to any page whose motion
follows the scroll.

## Size and meaning of motion

- A small fade or a shift of a few dozen pixels moves without being noticed. Use moves, zooms, rotations and
  mask reveals large enough to follow by eye as the page scrolls.
- Each section's motion shows that section's content: a problem section can untangle a pile of overlapping
  cards into a row; a features section can gather cards from all sides into one frame; a section on roles can
  send labels from one screen to each person. Motion tied to content does not read as decoration however
  large it is.
- Large motion does not need pinning. Pinning makes the page longer and phone scrolling heavier; a page that
  flows vertically can carry large element motion on its own.
- For images: a frame that opens from small to large as it approaches, and on switching, the new image
  settling in from close up while the old one recedes. Keep tap-to-enlarge working.

## Linking an explanation to a diagram

When readers cannot tell which part of a diagram an explanation refers to, give both the same three cues:

- a number and a color per explanation, with the same mark on the matching part of the diagram;
- while the explanations are read, the diagram stays at the top of the screen, the matching part framed in
  its color and the rest dimmed;
- under each explanation, the name of the matching part in text, so the link survives without color and
  without motion.

A wide diagram (a one-row table) is rearranged into a grid on phones. Which explanation matches which part is
a fact of the product; when it was inferred, say so and have the client confirm it.

## Pacing: holds and moving stretches

A **moving stretch** is the range of scrolling over which a scroll-linked animation runs; a **scene change** is
the moving stretch that turns one pinned scene into the next. On a page of pinned scenes, a **hold** is a
stretch of scrolling where the finished picture stays still. An unpinned scrolling page has moving stretches
but no holds; the sensitivity rule below applies to it as well, the hold lengths do not. Without holds, a thumb swiping on a phone overshoots the key moments;
with holds that are too long, the moving stretches get short and the page reacts too sharply.

- Keep holds short and moving stretches long. Starting points on phones: a hold of about 0.3-0.5 screen
  heights, a moving stretch of about 0.8, a scene change of about 1; desktop can be shorter.
- Let the picture follow the scroll with a slight lag (for example a scrub with a time value) and ease the
  start and end of each motion, so small finger jitter does not make it jump.
- Measure sensitivity: scroll a fixed small amount (for example 40px) and see how far the main element (the
  one the eye follows) moves on screen once it settles; the skill `audit` measures it down the whole page with
  `--sensitivity`, one selector per section's main element. More than half the screen per step is too
  sensitive. The number falls when a moving stretch gets longer or the motion shorter. A lag and easing
  remove jitter instead, which the number does not show (easing even raises its peak, so compare numbers
  taken with the same easing); judge them by touching the page.
- Shorter holds mean fewer swipes stop inside a key moment; smooth reaction matters more to the impression,
  so lengthen holds only step by step and watch the page length.

## Touch devices: no position correction

- On touch devices (`hover: none`, `pointer: coarse`), do not move the page with JavaScript after the finger
  lifts. Snapping to a key moment fights inertial scrolling and causes overshoot, bounce-back and catches;
  a desktop simulation does not show it.
- CSS `scroll-snap` also fits poorly with pinned scenes: a long hold makes the snap strong, and a slow
  scroller is pulled back to the same moment again and again.
- With a mouse wheel, snapping may stay, but only forward in the direction of travel; never pull back after
  an overshoot. A reversal of direction feels wrong on any device.

Holds are made by how the scroll distance is divided, not by snapping.

## In-page links, the mobile address bar, the header

- Compute where an in-page link or a tab lands from the start and end positions the scroll-driven animation
  itself holds, aiming at the middle of a hold; positions computed from scene heights drift when the mobile
  address bar grows or shrinks.
- Add the difference between the large and small viewport heights (`100lvh` and `100svh`) to the height of a
  pinned scene, so no gap shows under it when the address bar retracts.
- On phones, hiding the header (logo included) while scrolling down and showing it when scrolling up gives
  scenes the full screen. Keep it shown near the top of the page, while the menu is open, and while focus is
  inside it.

## Overflow inside pinned stages

A pinned scene is usually wrapped in `overflow: hidden`, so an element that runs off the screen does not
change the page's width, yet it looks cut off at the edge.

- Check overflow per element (its bounding box against the screen edge), not by the page width.
- Decorations sized by the longer screen side (`vmax`) far exceed the width of a portrait phone; size them by
  the width on phones.
- On short screens, prepare a layout that drops the diagram and keeps the text, rather than shrinking the
  diagram until it cannot be read.

## Animation code that survives a resize

- An animation written only as "from where" (a `from()` tween) can record its paused state (for example
  transparent) as the end state when positions are recalculated on resize, leaving an element invisible and a
  screen with nothing on it. Write start and end explicitly (`fromTo()`) for anything that may be
  recalculated.
- Write the static, visible layout as the base state in CSS and let the animation override it only once the
  library has loaded. The other way round leaves hidden elements when the library fails.

## Reduced motion and failed libraries

With `prefers-reduced-motion` or without the animation library, remove pinning, holds and snapping, and lay the
elements out vertically, visible from the start. Information that motion carried (such as which explanation
matches which part of a diagram) is also carried by static cues: marks, text, colored frames.
