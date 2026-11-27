# kakkoo-ui

kakkoo-ui is a set of agent skills for building landing pages and marketing websites (LP/HP) with impact. It
works as a plugin for Claude Code and the Claude apps, and as plain skills for other coding agents.

Asked for a landing page, an agent tends to return one that is tidy and forgettable: the same layouts,
gradients and rows of cards on every product. kakkoo-ui changes what the agent is asked for. It names the
page's form and what counts as failure, removes the limits that keep the page flat, and has the pictures and
motion drawn from the product itself. It then measures and reviews the result.

The skills first decide whether the target is an LP/HP or an app UI, because the two need opposite
treatment: an LP/HP needs boldness, and the restraint that holds it back is exactly what makes an app screen
easy to use.

## Skills

| Skill | Use it to |
|---|---|
| `kakkoo-ui` | Decide whether the target is an LP/HP, an app UI, or out of scope, and hand the work to the skill for that case |
| `brief` | Write the brief and the order for a design subagent that builds an LP/HP |
| `direction` | Build an LP/HP yourself: fix a direction and a scene plan first, then build and look |
| `bolder` | Strengthen an existing LP/HP that is tidy but flat, keeping its content |
| `variants` | Make several versions of an LP/HP, at different levels of motion or in different visual directions, and compare them side by side |
| `refine` | Finish an LP/HP from the client's feedback: impressions turned into measurable criteria, brand colors, the client's own words, scroll pacing and stability |
| `audit` | Review a built LP/HP: measurements, signs of an AI-made or template look, copy, risks of boldness |
| `app-ui` | Build, review or fix app screens with restraint rules |

You do not need to name a skill. Ask the agent for what you want, for example "make a landing page for this
product", "this page feels flat, make it bolder" or "give me a few directions to choose from", and the agent
picks the skill.

## Supported environments

| Environment | Skills | Measuring and comparison scripts |
|---|---|---|
| Claude Code | Yes | Yes |
| Claude apps (claude.ai on the web, desktop and mobile) | Yes | No: the chat cannot run the scripts |
| Cowork | Yes | Not tested |
| Codex, Cursor, GitHub Copilot and other agents that read skills | Not tested | Not tested |

## Requirements

The skills themselves need nothing else. Two skills run bundled Node.js scripts:

- `audit`, and `app-ui` through it, measures pages with `skills/audit/scripts/measure.mjs`.
- `variants` writes a side-by-side comparison page with `skills/variants/scripts/compare.mjs`.

> [!NOTE]
> The scripts need [Node.js](https://nodejs.org/). `measure.mjs` also needs
> [Playwright](https://playwright.dev/docs/intro) with Chromium, which is not bundled. The agent uses the
> project's own Playwright or installs it in a scratch folder.

## Installation

Use the Claude Code plugin in Claude Code, and the Claude apps method for claude.ai and Cowork. For other
agents, install the skills with one of the three skill installers; each installs the same skills, so choose
the one whose command you have (`npx` comes with Node.js, `gh` is the GitHub CLI).

> [!IMPORTANT]
> Install all the skills, not a selection. The skills hand work to each other, and `app-ui` runs the
> measuring script in the `audit` skill's folder.

### Claude Code plugin

In Claude Code, run these two commands. The first registers the kakkoo-ui repository as a plugin
marketplace; the second installs kakkoo-ui from it.

```text
/plugin marketplace add kulikala/kakkoo-ui
/plugin install kakkoo-ui@kakkoo-ui
```

To update to the latest version, run these in a terminal and restart Claude Code:

```sh
claude plugin marketplace update kakkoo-ui
claude plugin update kakkoo-ui@kakkoo-ui
```

### Claude apps and Cowork

On claude.ai (web) or in the desktop app, open **Customize > Plugins**, choose **Add > Add marketplace**,
enter `kulikala/kakkoo-ui`, and install kakkoo-ui. The plugin is installed on your claude.ai account, so it
is also available in the mobile app and in Cowork when you sign in with the same account.

### `npx skills add`

Install the skills with [skills](https://github.com/vercel-labs/skills):

```sh
# Install
npx skills add kulikala/kakkoo-ui --skill '*' -g

# Update
npx skills update -g
```

`--skill '*'` installs all the skills. `-g` installs them in your home folder so they work in every project.

### `gh skill install`

Install the skills with the GitHub CLI's `gh skill` command (a preview feature):

```sh
# Install
gh skill install kulikala/kakkoo-ui --all --scope user

# Update
gh skill update --all
```

`--all` installs all the skills. `--scope user` installs them in your home folder so they work in every
project.

### `npx openskills install`

Install the skills into the current repository with [OpenSkills](https://github.com/numman-ali/openskills),
which also lists them in the repository's `AGENTS.md`:

```sh
# Install and list in AGENTS.md
npx openskills install kulikala/kakkoo-ui -y
npx openskills sync -y

# Update and list in AGENTS.md
npx openskills update
npx openskills sync -y
```

`-y` installs all the skills without asking which ones.

## Usage

Ask the agent for a page, a stronger page, versions to choose from, or a review, as in the examples under
[Skills](#skills). The agent runs the scripts itself when a skill calls for them. To run them by hand, from
the repository's top folder:

```sh
# Measure a page
node skills/audit/scripts/measure.mjs <url> <out dir> [--widths 360,1280] [--app] [--gestures] [--sensitivity "<selector>|<selector>"] [--cta "<selector>"]

# Compare variants side by side
node skills/variants/scripts/compare.mjs <out file>.html <label>=<url or path> [<label>=<url or path> ...]
```

`measure.mjs` loads each page at several widths and scrolls it one screen at a time. It reports:

- horizontal overflow and console errors;
- tap targets under 44px, text under 14px and low contrast;
- page length, in-page links hidden under a fixed header, elements cut off at the screen edge inside pinned
  stages, and blank screens.

It saves a screenshot of each scroll step, plus screenshots with reduced motion and with JavaScript turned
off at the narrowest width. The options:

| Option | What it does |
|---|---|
| `--widths` | Measures at the given widths instead of the default set |
| `--app` | App mode: measures the whole page at each width and takes one screenshot of the first screen |
| `--gestures` | Adds a check of scroll stability under inertial swipes on a touch phone |
| `--sensitivity` | Adds how far each given element moves on screen per small scroll |
| `--cta` | Adds whether the main call to action is on the first screen |

The script finds Playwright from the current folder. Run it from a folder where Playwright is installed, or
set `PLAYWRIGHT_PATH` to that Playwright's folder (`<folder>/node_modules/playwright`).

`compare.mjs` writes a page that shows each variant in a desktop and a phone frame that scroll
independently.

## Using kakkoo-ui with Modern Web Guidance

[Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) is a skill that gives coding
agents current practice for HTML, CSS and client-side JavaScript. When it is installed, the kakkoo-ui skills
that build or fix pages use it before writing code, and the orders they give design subagents tell them to
use it too. Modern Web Guidance decides how each effect is built; kakkoo-ui decides what the page does and
how bold it is. kakkoo-ui works without it.

To install it, follow its README. Its quickstart is:

```sh
npx modern-web-guidance@latest install
```

## Changing the skills

[`docs/agreed-constraints.md`](docs/agreed-constraints.md) lists constraints the owner agreed to on
purpose. Keep them when reviewing or rewriting a skill, and record a new one there when it is agreed.

## Credits

- The direction fields in `direction` (product, character words that fit no other product, world, signature)
  and the review approach in `app-ui` (deciding how much to change, fixing one aspect at a time) follow ideas
  from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky, CC BY 4.0. The text here is newly
  written.
- The idea in `variants` of splitting designers by role and responsibility, with what they refuse, follows a
  note.com article (September 2026) on getting divergent design options from AI agents. The text here is
  newly written.
- [Hallmark](https://github.com/nutlope/hallmark), [Impeccable](https://github.com/pbakaus/impeccable) and
  [Taste Skill](https://github.com/leonxlnx/taste-skill) served as references for which capabilities a
  design plugin offers; no text or assets were taken from them.

## License

[MIT](LICENSE)
