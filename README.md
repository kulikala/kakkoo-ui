# kakkoo-ui

kakkoo-ui is a set of agent skills for making websites that visitors remember: landing and sales pages,
campaign and event sites, product and service sites, corporate, brand and careers sites. It works as a plugin
for Claude Code and the Claude apps, and as plain skills for other coding agents.

Asked for a website, an agent tends to return one that is tidy and forgettable: the same layouts, gradients
and rows of cards on every product and every company. kakkoo-ui changes what the agent is asked for:

- the page's overall structure, such as a sequence of full-screen scenes that change as the visitor
  scrolls;
- what counts as failure, such as a page that is merely tidy;
- no upper limits on type weight, color or motion, only a short list of patterns that make a page look
  machine-made, while accessibility and copy rules stay;
- pictures and motion built from what the site presents, such as parts of a product's real screens or the
  client's own photos, instead of stock images.

It then measures the page at several widths and reviews it for copy, layout and scrolling problems.

The skills first decide, page by page, whether the target is a website page or an app UI. The two need
opposite treatment: a website page needs boldness, and the restraint that holds it back is exactly what makes
an app screen easy to use. They then settle the kind of website: what counts as success, what the site
presents, how often visitors come back, how long the site lives and where visitors enter. A careers site that
applicants return to is not built like a one-off campaign page, and within one site the top page can be
bolder than the pages visitors read or come back to.

## Skills

| Skill | Use it to |
|---|---|
| `kakkoo-ui` | Decide whether the target is a website page, an app UI, or out of scope, and hand the work to the skill for that case |
| `brief` | Write the brief and the instructions for a design subagent that builds a website |
| `direction` | Have the agent build a website itself, without a design subagent: fix a direction and a scene plan first, then build and look |
| `bolder` | Strengthen an existing website that is tidy but flat, keeping its content |
| `variants` | Make several versions of a website or one of its pages, at different levels of motion or in different visual directions, and compare them side by side |
| `refine` | Finish a website from the client's feedback: impressions turned into measurable criteria, brand colors, the client's own words, scroll pacing and stability |
| `audit` | Review a built website: measurements, signs of an AI-made or template look, copy, risks of boldness |
| `app-ui` | Build, review or fix app screens with restraint rules |

You do not need to name a skill. Ask the agent for what you want, for example "make a landing page for this
product", "redo our corporate site", "this page feels flat, make it bolder" or "give me a few directions to
choose from", and the agent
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
(see [Supported environments](#supported-environments)), use one of methods 1 to 3: they install the same
skills, so pick the tool you have (`npx` comes with Node.js; `gh` is the GitHub CLI). Methods 1 and 2 install
into your home folder; method 3 installs into the current repository. In Claude Code you can install kakkoo-ui
as a plugin instead (method 4). On claude.ai and in Cowork, use method 5. Open the method you choose below
for its steps.

> [!IMPORTANT]
> Install all the skills, not a selection. The skills hand work to each other, and `app-ui` and `refine` run
> the measuring script in the `audit` skill's folder.

<details>

<summary>1. <code>npx skills add</code></summary>

Install the skills with the [`skills` CLI](https://github.com/vercel-labs/skills):

```sh
# Install
npx skills add kulikala/kakkoo-ui --skill '*' -g

# Update
npx skills update -g
```

`--skill '*'` installs all the skills. `-g` installs them in your home folder so they work in every project.

</details>

<details>

<summary>2. <code>gh skill install</code></summary>

Install the skills with the GitHub CLI's `gh skill` command (a preview feature):

```sh
# Install
gh skill install kulikala/kakkoo-ui --all --scope user

# Update
gh skill update --all
```

`--all` installs all the skills. `--scope user` installs them in your home folder so they work in every
project.

</details>

<details>

<summary>3. <code>npx openskills install</code></summary>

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

</details>

<details>

<summary>4. Claude Code plugin</summary>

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

</details>

<details>

<summary>5. Claude apps and Cowork</summary>

On claude.ai (web) or in the desktop app, open **Customize > Plugins**, choose **Add > Add marketplace**,
enter `kulikala/kakkoo-ui`, and install kakkoo-ui. The plugin is installed on your claude.ai account, so it
is also available in the mobile app and in Cowork when you sign in with the same account.

</details>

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
node <skills>/audit/scripts/measure.mjs <url> <out dir> [--widths 360,1280] [--app] [--gestures] [--travel] [--sensitivity "<selector>|<selector>"] [--cta "<selector>"] [--max-screens <n>]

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
| `--travel` | Adds checks on a touch phone at 390px, with screenshots of each: whether each position looks the same scrolling down and back up, whether a change of the viewport height alone moves the scroll or blanks the screen, and what a fresh load at each in-page link's target shows |
| `--sensitivity` | Adds how far each given element moves on screen per small scroll |
| `--cta` | Adds whether the main call to action is on the first screen |
| `--max-screens` | Sets the page length, in screen heights, above which the page is reported as long (25 by default) |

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
