# kakkoo-ui

kakkoo-ui is a set of agent skills for building landing pages and marketing websites that visitors
remember. It works as a plugin for Claude Code and the Claude apps, and as plain skills
for other coding agents.

Asked for a landing page, an agent tends to return one that is tidy and forgettable: the same layouts,
gradients and rows of cards on every product. kakkoo-ui changes what the agent is asked for:

- the page's overall structure, such as a sequence of full-screen scenes that change as the visitor
  scrolls;
- what counts as failure, such as a page that is merely tidy;
- no upper limits on type weight, color or motion, only a short list of patterns that make a page look
  machine-made, while accessibility and copy rules stay;
- pictures and motion built from the product itself, such as parts of its real screens, instead of stock
  images.

It then measures the page at several widths and reviews it for copy, layout and scrolling problems.

The skills first decide whether the target is a marketing page (a landing page or a marketing website) or an
app UI. The two need opposite treatment: a marketing page needs boldness, and the restraint that holds it back
is exactly what makes an app screen easy to use.

## Skills

| Skill | Use it to |
|---|---|
| `kakkoo-ui` | Decide whether the target is a marketing page, an app UI, or out of scope, and hand the work to the skill for that case |
| `brief` | Write the brief and the instructions for a design subagent that builds a marketing page |
| `direction` | Have the agent build a marketing page itself, without a design subagent: fix a direction and a scene plan first, then build and look |
| `bolder` | Strengthen an existing marketing page that is tidy but flat, keeping its content |
| `variants` | Make several versions of a marketing page, at different levels of motion or in different visual directions, and compare them side by side |
| `refine` | Finish a marketing page from the client's feedback: impressions turned into measurable criteria, brand colors, the client's own words, scroll pacing and stability |
| `audit` | Review a built marketing page: measurements, signs of an AI-made or template look, copy, risks of boldness |
| `app-ui` | Build, review or fix app screens with restraint rules |

You do not need to name a skill. Ask the agent for what you want, for example "make a landing page for this
product", "this page feels flat, make it bolder" or "give me a few directions to choose from", and the agent
picks the skill.

## Supported environments

| Environment | Skills | Measuring and comparison scripts |
|---|---|---|
| Claude Code | Yes | Yes |
| Claude apps (claude.ai on the web, desktop and mobile) | Yes | Not tested |
| Cowork | Yes | Not tested |
| Codex, Cursor, GitHub Copilot and other agents that read skills | Not tested | Not tested |

The scripts have been run on macOS only; Linux and Windows are not tested.

## Requirements

The scripts need [Node.js](https://nodejs.org/), and the measuring script also needs
[Playwright](https://playwright.dev/docs/intro) with Chromium, which is not bundled. The skills themselves
need nothing else.

- `audit`, `app-ui` and `refine` measure pages with `skills/audit/scripts/measure.mjs`.
- `variants` writes a side-by-side comparison page with `skills/variants/scripts/compare.mjs`.

## Installation

Use one method only, so the skills are not installed twice. For Claude Code or another agent that reads skills
(see [Supported environments](#supported-environments)), use one of the first three methods: they install the
same skills, so pick the tool you have (`npx` comes with Node.js; `gh` is the GitHub CLI). The first two install
into your home folder; `npx openskills install` installs into the current repository. In Claude Code you can
install kakkoo-ui as a plugin instead. On claude.ai and in Cowork, use
[Claude apps and Cowork](#claude-apps-and-cowork).

> [!IMPORTANT]
> Install all the skills, not a selection. The skills hand work to each other, and `app-ui` and `refine` run
> the measuring script in the `audit` skill's folder.

### `npx skills add`

Install the skills with the [`skills` CLI](https://github.com/vercel-labs/skills):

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

`-y` skips the prompts; on `install`, it installs all the skills.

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

## Usage

Ask the agent for a page, a stronger page, versions to choose from, or a review, as in the examples under
[Skills](#skills). When a skill calls for the scripts, the agent runs them itself, using the project's own
Playwright or installing it in a scratch folder.

To run the scripts by hand, first install Playwright with Chromium (see [Requirements](#requirements)), for
example in a scratch folder:

```sh
npm i playwright && npx playwright install chromium
```

Then run the scripts from that folder, or from anywhere with `PLAYWRIGHT_PATH` set to the absolute path of
`<scratch folder>/node_modules/playwright`. `<skills>` is the `skills` folder of a clone of this repository,
or the folder the skills were installed into; a clone is the simplest way to run the scripts by hand.

```sh
# Measure a page
node <skills>/audit/scripts/measure.mjs <url> <out dir> [--widths 360,1280] [--app] [--gestures] [--sensitivity "<selector>|<selector>"] [--cta "<selector>"]

# Compare variants side by side
node <skills>/variants/scripts/compare.mjs <out file>.html <label>=<url or path> [<label>=<url or path> ...]
```

`measure.mjs` loads the page at several widths (by default 320, 360, 390, 768, 1024, 1280 and 1440px) and
scrolls it one screen at a time. It reports:

- horizontal overflow and console errors;
- tap targets under 44px, text under 14px and low contrast (text over images or gradients is not checked);
- page length, in-page links hidden under a fixed header, elements cut off at the left or right screen edge,
  and blank screens.

It writes `report.json` and a screenshot of each scroll step into `<out dir>`, plus screenshots with reduced
motion and with JavaScript turned off at the narrowest width; use a new folder for each run. It exits with 0
when the page passes, 1 on horizontal overflow or a console error, 2 on a usage error or when Playwright is
not found, and 3 when the page fails to load. The options:

| Option | What it does |
|---|---|
| `--widths` | Measures at the given widths instead of the default ones |
| `--app` | App mode: no page-length warning, and only the first screen is scrolled to and screenshotted, so the cut-off and blank-screen checks cover that screen only |
| `--gestures` | Adds a check of scroll stability under inertial swipes on a touch phone |
| `--sensitivity` | Adds how far each given element moves on screen per small scroll |
| `--cta` | Adds whether the main call to action is on the first screen |

`compare.mjs` writes a page that shows each variant in a desktop and a phone frame that scroll independently.
When variants are given as local paths, it writes them relative to the output file, so open the page through a
local server whose root holds both the page and the variants, for example `python3 -m http.server` in that
folder.

## Using kakkoo-ui with Modern Web Guidance

[Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) is a skill that gives coding
agents current practice for HTML, CSS and client-side JavaScript. When it is installed, the kakkoo-ui skills
that build or fix pages use it before writing code, and the instructions they give design subagents tell them to
use it too. Modern Web Guidance decides how each effect is built; kakkoo-ui decides what the page does and
how bold it is. kakkoo-ui works without it.

Install it with the command below; for other options, see its
[README](https://github.com/GoogleChrome/modern-web-guidance):

```sh
npx modern-web-guidance@latest install
```

## Contributing

[`docs/agreed-constraints.md`](docs/agreed-constraints.md) lists deliberate design constraints of the
skills. Keep them when changing a skill, and add new ones there.

## Credits

- The direction fields in `direction` (product, character words that fit no other product, world, signature)
  and the review approach in `app-ui` (deciding how much to change, fixing one aspect at a time) follow ideas
  from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky, CC BY 4.0. No text from unslop is
  reused.
- The idea in `variants` of splitting designers by role and responsibility, with what they refuse, follows a
  note.com article (September 2026) on getting divergent design options from AI agents. No text from the
  article is reused.
- [Hallmark](https://github.com/nutlope/hallmark), [Impeccable](https://github.com/pbakaus/impeccable) and
  [Taste Skill](https://github.com/leonxlnx/taste-skill) served as references for which capabilities a
  design plugin offers; no text or assets were taken from them.

## License

[MIT](LICENSE)
