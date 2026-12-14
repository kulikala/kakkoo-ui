# Changelog

Version numbers follow [Semantic Versioning](https://semver.org/).
A release that changes what the agent does raises the minor version.

## [0.2.0] - 2026-12-14

### Changed

- Pages reviewed with `audit` or compared with `variants` no longer contain text meant for whoever built the page rather than for visitors, such as instructions copied from the brief or notes on how the page was made.
- `audit` flags mock dashboards or status panels on a website that do not match the product's real screens or facts.
- Pages built with `direction` avoid both the default look for the product and the look commonly used to escape that default. `audit` also counts that second look as a sign of a machine-made page.
- App screens built or reviewed with `app-ui`:
  - use the words their users use;
  - describe each state by what the person can do now;
  - drop hints that repeat a label, slogans on sign-in and loading screens, cards nested in cards, and status badges on states that never change.

## [0.1.0] - 2026-12-01

### Added

- First release, with the skills `kakkoo-ui`, `brief`, `direction`, `bolder`, `variants`, `refine`, `audit` and `app-ui`. See the [README](README.md) for what each skill does and how to install them.

[0.2.0]: https://github.com/kulikala/kakkoo-ui/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/kulikala/kakkoo-ui/releases/tag/v0.1.0
