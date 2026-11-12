# Restraint rules for app UI

Each rule names what to do and why it helps people working on the screen. The project's design system, when
there is one, takes precedence; these rules fill the gaps.

## Spacing

- Use one spacing scale (for example multiples of 4px) and nothing outside it. Odd values (13px, 22px) are the
  most common trace of unplanned layout.
- Space inside a group is smaller than space between groups, so grouping is visible without borders.
- Elements of the same kind get the same size and spacing on every screen.

## Color

- Build surfaces, borders and text from one neutral scale, slightly tinted if the brand suggests it. Text uses
  three levels: primary, secondary, muted.
- One accent color, used for the primary action and the most important state. Status colors (success,
  warning, error) are used only for status.
- No hue-shifting gradients, glowing shadows or neon borders. Borders are thin and low-contrast.
- Check contrast: body text at least 4.5:1, large text and essential icons at least 3:1.

## Type

- Two or three weights (for example regular and medium, with semibold rarely). Hierarchy comes from size and
  color; heavy weights everywhere flatten it.
- A short, fixed set of sizes with clear roles (page title, section title, body, caption).
- Numbers in tables and metrics use tabular figures and one format across the app.

## Icons

- One icon set, one size per context, one stroke width. No emoji as icons.
- An icon earns its place by helping recognition (navigation, actions in dense rows); remove icons that only
  decorate headings.

## Copy

- Plain labels that name the action or the object ("Save changes", "Invoices"). No exclamation marks,
  greetings or hype words.
- Numbers only with their meaning and source; no unexplained "+12%".
- Error messages say what happened and what to do next.

## Layout and states

- Every screen is designed for empty, loading (skeleton or progress that matches the layout), error and full
  states, and for long text and many rows.
- Nested rounded corners follow "outer radius minus the gap"; not everything is a pill.
- Tables and forms align to a clear grid; primary actions sit where the eye ends a task.

## Motion

- Motion answers an action (a press, a change of state, an item added or removed) and is short. One easing
  curve across the app.
- No floating, pulsing or breathing elements, no parallax, no hover that scales cards. A pulse is only for
  something that is actually live.
- Respect reduced motion.
