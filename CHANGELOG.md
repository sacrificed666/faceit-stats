# 📜 Changelog

All notable changes to FACEIT Stats are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html). How versions are cut is described in [docs/releases.md](./docs/releases.md).

## [Unreleased]

## [1.1.1] - 2026-12-01

### Removed

- ⚡ The **Effects** setting: every device gets the blurred range toolbar and profile panels and the player cards that lift under the pointer. Reduced transparency in the system still makes the panels opaque.

## [1.1.0] - 2026-12-01

### Changed

- 🧭 Empty states offer a way forward (NN/g): a section with no matches in the range offers the last 100 matches, and a match history the filters empty offers **Reset filters**.
- 🔢 The places of the leaderboard line up at their last digit, as numbers in a column should.
- 📱 Selects use 16 px text on touch screens, so iOS no longer zooms into them; match room links, segments, range choices, header links and player names reach a finger's size.
- 🏷️ Page translators leave nicknames and map names as they are (`translate="no"`), and focus stops clear of the range toolbar stuck at the top.
- 🎚️ Ranking bars glide to a new length with a rounded clip instead of a width, so the change never moves the layout.
- 👆 A tap acts at once: `touch-action: manipulation` drops the double-tap zoom delay, and the press light marks a tap instead of the grey flash.
- 📰 Headings break into even lines and paragraphs keep their last word company (`text-wrap: balance` and `pretty`), and the copy uses typographic apostrophes (’) in every language.
- 🔎 A player's match history narrows to the kind of match too: with the squad or without it, close ones of three rounds or fewer, overtime, with a 3K or more, or the best games with a rating of 1.20 and up; under the table it says how many of the range's matches are shown.
- 🗺️ The map pool shows the rating and ADR per map as well, each green above its even mark (1.00 and 80) and red below.
- ⚙️ The language in settings is one capsule with its flag that opens the list of languages, as in the DevOps platform, instead of a grid of ten.
- 🔤 A player's name in the profile keeps the tails of g, q and y, which its one-line clip cut off.
- 🖱️ Rows, outlined buttons, icon buttons and selects warm to orange under a mouse, and a focused select takes a soft orange ring.
- 🔘 The icons of the squad tiles, empty states, notices and the error screen sit on tinted discs with a fine edge.
- 📈 Trend charts glow softly under the 5-match average.
- ⚔️ The comparison shows the record together and against each other as a short bar of wins with a line at half, like the duos.
- ↕️ The column a table is sorted by wears the chosen look in its header.
- 🏷️ Ups and downs are small pills tinted in their own colour, and win and loss badges have a fine edge of theirs.
- 📊 Ranking bars run along a faint rail, so a short bar still shows the full length; a map without a picture shows its initials on a warm tint.
- 🎯 Everything chosen wears one look, a soft fill and a fine edge of orange with its words in orange, instead of solid orange: the open page, the range, segmented controls and the language; outlined buttons fill with a breath of orange under the pointer.
- 📏 Each figure of a player's current form sits on a scale cut at its bad and good marks, with a tick at the squad's average and the player's dot in the colour of its stretch.
- 👥 Each of the most frequent duos shows its win rate as a bar with a line at half, like the bars by party size beside it.
- 🚦 CI skips the build, the browser tests and the image when only the docs change, cancels older runs of `development` and installs quicker; the hourly monitor checks out only its check and skips the weekly Lighthouse run, and a release build of the image starts from the layers CI already built.
- ⬆️ Every package on its latest version: Next.js 16.4.6, which closes a known advisory in 16.4.0, React 19.3.1, Vite 8.4, Vitest 5.1, jsdom 31, jest-dom 8, Node types 26, Playwright 1.65, axe 4.14, Sass 1.108, oxlint 1.96 and oxfmt 0.81 (the code is formatted again with it).
- 🔢 The squad's figures count from the old value to the new one when the range changes; the first page shows them at once.
- 💡 Panels carry a soft orange light in their top corner; under a mouse their edge warms and the surface lights up where the pointer is, and a press on a button sends a ring of light, as in Finance. Panels stay solid, without blur.
- 📱 On the narrowest phones the compared players' ELO no longer runs into each other: the unit wraps under the figure.
- 🔗 Finance shares the common files too: `make shared`, `make shared-sync` and the weekly check cover all four apps, and the live check also reads a health check with a query, such as `/healthz?db=1`.

## [1.0.0] - 2026-10-15

The first release.

### Added

- 🧑‍🤝‍🧑 A squad overview with the average ELO, squad K/D and win rate, matches played together and the hottest streak.
- 🃏 Compact player cards with the level, ELO progress to the next level, region ranking, rating, K/D, ADR, win rate, recent results and the last match, in grids that fit the number of players without empty cells.
- ⭐ A Rating 1.0 and the share of rounds survived for every match, calculated from the FACEIT match statistics.
- 🚦 Good values in green and weak ones in red, with the same thresholds on cards, tables, bars, charts and data tables.
- 🖼️ The FACEIT picture of every map next to its name, in the feed, the map pool, the match history and the comparison.
- 🕹️ One feed of recent matches for the whole squad, a sortable leaderboard, rankings against the squad average and per-player trend charts with a readout that never covers the lines.
- 🗺️ A map pool heatmap of win rate, K/D or picks, duos and lineups detected from shared matches, and records such as the best rating, the most kills or the longest win streak.
- 👤 Player pages with current form, a trend chart, maps, a filterable match history, teammates, lifetime and playstyle statistics.
- ⚔️ A head-to-head comparison of two players, including every match they played together or against each other.
- 🎚️ One range for every page: the last 7, 30 or 90 days, or the last 20, 50 or 100 matches, kept in the address, in a floating toolbar with links to every section.
- ⚙️ A settings panel with the theme (automatic, light or dark, without a flash), full or reduced effects (reduced by default outside Apple devices) and the language.
- 🌍 Ten languages under their own addresses: English, Ukrainian, Czech, German, Spanish, French, Italian, Dutch, Polish and Portuguese, with correct plurals, numbers and dates.
- ♿ WCAG AA support: landmarks, sortable table headers, native radio groups and meters, and charts with data tables.
- 🔎 Canonical and `hreflang` links, generated share cards for every page and language, a sitemap, robots rules and JSON-LD.
- ⚡ Prerendered pages refreshed every five minutes, a shared cache for FACEIT responses, throttled, retried requests and links that prefetch one shared shell per kind of page.
- 📱 An installable web app with PNG and maskable icons, a notice when the connection drops and a translated error screen with a retry, even when the layout itself fails.
- 📴 A page of its own in every language when a page cannot load offline, which reloads itself once the connection is back.
- 🖨️ Printed pages in dark text on white in any theme, without the controls.
- 🛡️ A server-only API key, validated FACEIT data, flags served by the app itself and strict security headers.
- 📜 Server logs for every failed request and every failed refresh in the background, with the route and the reference of the error, never with the address.
- 🧪 Unit tests, end-to-end tests against a mock FACEIT API in Chrome and Safari's WebKit, visual tests, axe checks and a Lighthouse budget in CI.
- ▲ Vercel deployments with the server functions in Frankfurt, close to the visitors in Europe.
- 🐳 Docker images for development, staging and production: a multi-stage Dockerfile, a Compose overlay per environment, a non-root standalone server without Linux capabilities and with resource limits, environment files passed to the build as secrets and a `/healthz` endpoint for health checks; every release also publishes the production image to GitHub Packages for amd64 and arm64 with provenance and an SBOM.
- 📡 A `security.txt` for private reports and a monitor that checks the live site and the age of the squad data every hour and its Lighthouse scores every week.
- 🪝 Git hooks and CI checks for formatting, one-line comments, em and en dashes, Conventional Commits and pull request titles.
- 🛠️ A Makefile with a coloured, grouped `make help`: setup that creates `.env` from `.env.example`, the dev server, checks, end-to-end tests, every Docker environment and a sync of the files the three apps share.

[Unreleased]: https://github.com/sacrificed666/faceit-stats/compare/v1.1.1...HEAD
[1.1.1]: https://github.com/sacrificed666/faceit-stats/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/sacrificed666/faceit-stats/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/sacrificed666/faceit-stats/releases/tag/v1.0.0
