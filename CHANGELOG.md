# 📜 Changelog

All notable changes to FACEIT Stats are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html). How versions are cut is described in [docs/releases.md](./docs/releases.md).

## [Unreleased]

## [1.2.0] - 2026-12-05

### Added

- 📺 A new look in the voice of a CS2 broadcast: page and section titles and big figures in heavy italic capitals, labels in small capitals, panels, buttons and bars with cut corners and a fine edge drawn inside, slanted orange stripes, and chosen tabs marked by an orange bar underneath. Nicknames keep their case.
- 🥇 A podium of the three highest ELOs at the top of the stats page, each step with the rating and form of the range.
- 🪜 An ELO ladder: every player's avatar on one line over the bands of the FACEIT levels, with the squad average, in lanes that keep close players apart; on a player page it raises that player and gives their place in the squad.
- 🕰️ The last session of a player, on their page and on the cards of the standings: the matches, record and rating of their latest run of matches.
- 🔽 Pickers of our own instead of the browser's selects, for the player, map and kind filters, the sort of the standings and the compared players: avatars and map pictures in the list, keys and letters as WAI-ARIA describes.
- 🧩 A lineup and veto planner: pick who is playing by their avatars, and the heatmap narrows to them, the last row adds them up and **Play** and **Ban first** name the two best and the two weakest maps, with win rates held near even for small samples. The lineup is kept in the address.
- 🔎 The recent matches filter by player, by map and to the matches played together, with **Reset filters** when nothing is left.
- ↔️ Shared matches on the compare page offer the last 100 matches when the two have none in the range.
- 🎚️ Any range: 1 to 365 days or 1 to 100 matches, kept in the address like the listed ones (`?range=14d`, `?range=37`).

### Changed

- 🗂️ The squad lives on three pages instead of one long one: **Stats** (podium, ladder, figures, standings, rankings, trends), **Maps** (the veto over the map pool) and **Matches** (records, the latest matches, playing together), each with its own sections in the bar. The first page and its tab are called **Stats** in every language.
- 📱 On phones the pages sit in a tab bar at the bottom of the screen, an icon over a short word each, instead of a row of tabs under the logo.
- 🎚️ The range is one button that names it in words, on every screen, with two short lists (10, 20, 50 or 100 matches; 24 hours, 7, 30 or 90 days) and a count of your own; a sheet from the bottom on phones. The bar underlines the section being read, and below wide screens one button names it and opens the list.
- 🔷 Every cut shape draws its edge, cut corners included, as one frame inside the shape, and keyboard focus thickens that frame in orange instead of a square outline that the corners clipped. A press lights the pressed button in its own shape instead of a round ring.
- 🧭 The stats page answers first: the podium and the ladder, one band of four figures, then the standings, rankings and trends.
- 🏆 Players and Leaderboard are one **Standings** board with a Table / Cards switch, so the numbers no longer appear twice; on phones the table folds the form and the sorted metric under each name and sorts through a list.
- 🏅 Records are one compact list in two columns instead of eight cards, and the veto has a card of its own next to them; the map pool follows its lineup.
- 📌 The range bar runs the width of the page, the range on the left and the sections on the right.
- 🫂 Playing together is a band of party sizes and a card per duo, and the lifetime numbers of a player are one band with slanted meters.
- 📜 The match history of a player shows twenty matches at a time and fits a phone without scrolling sideways: the match, score, one metric and the link, with K-D-A, multi-kills and the sort folded in.
- 🚦 Standings, recent matches, shared matches and the match history colour only the rating and the sorted column, and ranking and teammate bars are orange at or above the average and grey below it, as printed, instead of every bar and number in colour. Shared matches show ten at a time.
- 📅 A chart whose first and last match fall in one year leaves the year out of its dates, so they no longer wrap onto a second line on phones.
- 🗺️ A map card on a player page shows the range in big figures with the change to all time under each, the matches on the picture and all time underneath, three cards in a row at most, and no longer cuts off the ADR column on wide screens with four cards in a row.
- 🔗 More from the squad is one panel of slim rows with each player's place by ELO under the name, two columns on phones instead of a card per player, under a title in the voice of the other sections.
- ⚔️ The compare page reads like a broadcast tale of the tape: values at the edges, the metric over one bar of shares with the leader in orange, a score of the form rows each player leads between the contenders, the ELO lead on the higher one and both sides lined up row by row. Metric names no longer wrap into three lines on phones, and a map row puts the matches under the win rate.
- 🎨 The edges of cut shapes warm as one under the pointer, new matches and cards fade in, ranking bars grow together after a change of metric instead of jumping, the map pool lights up the row and column of a cell, and the ladder names a player on a label of its own.
- 💀 The loading pages and the share cards take the new look, and a Ukrainian share card no longer shows an empty box for the № sign its font lacks.

- 📈 Trend charts share a scale that follows the usual spread, so one lucky match no longer flattens every chart; a peak above it runs along the top edge under a small arrow and keeps its value in the readout.
- 📱 Trend charts sit two in a row on phones, which halves the section, and a narrow card puts the value under the name.
- 🧱 A short last row of cards always shares the width evenly, also when it does not divide the columns, such as five maps on a player page in three and two; wide screens keep the shared row too.
- ⚡ Sections off screen skip their layout and paint until they come near (`content-visibility: auto`): with a four times slower CPU the squad page spends about two thirds less on layout and styles, and its largest paint comes about 230 ms sooner.
- ⚡ Avatars and map pictures offer only a 1x and a 2x file instead of sixteen widths, which takes about a fifth off the squad page's HTML, and match ratings travel with four decimals instead of fifteen.
- ⚡ The squad averages of every range on a player page travel as the counts where they change, which keeps them near 13 KB instead of 60 KB.
- ⚡ Links above the fold load their page when a pointer or the focus reaches them instead of on sight, which keeps the stats and player pages within their byte budgets with the two new pages in the header.
- 🧹 The icon tile of pickers that name no one thing is one shared `PickerGlyph`.

### Fixed

- 🧭 A jump to a section stops just under the range bar (88 px from the top instead of 160, where two offsets added up), and the bar underlines the section the jump led to, the last one included, instead of the one above it.
- 📏 The range bar keeps one height while you scroll on phones: the sections button has a fixed width, says **Sections** before the first section, and the range keeps to one line in its short form, such as **20 matches**.
- 🔤 Long words no longer run out of their boxes: labels such as _Headshotpercentage_ break with a hyphen, and page and section titles such as _Wedstrijden_ and _Wedstrijdgeschiedenis_ shrink a little on narrow phones.
- 📅 Chart dates that span two years read as month and year (_Mar 25 · Oct 26_) and stay whole, so a Portuguese date no longer pushes the page sideways on a 320 px phone.
- 🏆 The standings fit a 320 px phone without scrolling sideways, a record's figure moves under the name in a narrow list so a long word such as _overwinningen_ no longer squeezes it to a few letters, and nine-letter nicknames fit in the rankings, the trend cards and the squad list.
- 🫥 An empty range says so everywhere with a way to the last 100 matches: the current form offers it too, and the match history no longer blames filters nobody set. Players without matches in the range sink to the bottom of the map pool.
- 🏷️ The home link, the way back from a player and the 404 and error pages call the first page **Stats** instead of the squad overview, and on a player page the **Stats** tab marks the section it belongs to rather than claiming to be the page.
- 📱 The tab bar steps aside only for the range and settings sheets, not for every list that opens on the page.
- ✂️ Nine-letter nicknames such as JACKSONGG fit whole in the player page title on a 320 px phone and in the compare scoreboard on tablets, and slanted map names no longer lose the tip of their last letter.
- 🗺️ Cobblestone is named in full instead of _Cbble_, and its all-time numbers find the map by its full name.
- 🏅 A record counted in wins or aces shows the figure large and the word small under it, so a long word such as the Polish _wygranych_ no longer squeezes the player's name down to its first letter.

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

[Unreleased]: https://github.com/sacrificed666/faceit-stats/compare/v1.2.0...HEAD
[1.2.0]: https://github.com/sacrificed666/faceit-stats/compare/v1.1.1...v1.2.0
[1.1.1]: https://github.com/sacrificed666/faceit-stats/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/sacrificed666/faceit-stats/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/sacrificed666/faceit-stats/releases/tag/v1.0.0
