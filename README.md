# 🔶 FACEIT Stats

[![CI](https://github.com/sacrificed666/faceit-stats/actions/workflows/ci.yml/badge.svg)](https://github.com/sacrificed666/faceit-stats/actions/workflows/ci.yml)
[![CodeQL](https://github.com/sacrificed666/faceit-stats/actions/workflows/codeql.yml/badge.svg)](https://github.com/sacrificed666/faceit-stats/actions/workflows/codeql.yml)

A dashboard that puts a squad of friends side by side on **FACEIT CS2**: ELO and levels, form, rating, K/D, ADR and headshots, map pools, the duos that queue together, the latest matches and the best single games, over the last days or the last matches of every player. Two players can be compared head to head on their own page. Built with Next.js 16, React 19 and TypeScript 7, prerendered and refreshed every five minutes, in ten languages, accessible, light or dark.

**[🌐 Live demo](https://stats.sacrificed.me)**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/images/desktop-dark.jpg" />
  <img src="./docs/images/desktop-light.jpg" alt="The stats page with the podium, the ELO ladder, the squad figures and the standings" />
</picture>

## ✨ Highlights

- 📺 **A broadcast look**: heavy italic capitals, cut corners and slanted orange stripes, like the scoreboard of a CS2 stream, in light and dark
- 🥇 **Podium and ELO ladder**: the top three on their steps, and every player on one ELO line over the FACEIT level bands
- 🧑‍🤝‍🧑 **Squad at a glance**: squad K/D and win rate, matches played together and the hottest streak in one band
- 🃏 **Standings**: one board for every player, a sortable table with medals or cards with the level, ELO progress, region ranking, rating, K/D, ADR, win rate, last five results and the last match
- ⭐ **Rating 1.0 and survival**: an HLTV 1.0 rating and the share of rounds survived for every match, calculated from the FACEIT statistics
- 🚦 **Highlighted numbers**: good values in green and weak ones in red, with the same thresholds in every card, table and chart
- 🕹️ **Recent matches**: one compact feed for the whole squad with map pictures, where a match played together appears once with everyone who played, filtered by player, map or matches played together
- 📊 **Rankings**: ranked bars for rating, K/D, K/R, ADR, headshots or win rate against the squad average
- 📈 **Trends**: one small chart per player on a shared scale that a single lucky match does not stretch, with a five-match rolling average
- 🗺️ **Map pool**: a heatmap of win rate, K/D, rating, ADR or picks for every player and map with the map pictures, plus the whole squad
- 🧩 **Lineup veto**: pick who is playing and see the maps to play and to ban first, from their win rates with small samples held near even, kept in the address
- 🤝 **Playing together**: duos and lineups detected from shared match ids, with their win rates
- 🏅 **Records**: best rating, most kills, highest ADR, best K/D, headshot machine, MVPs, the longest win streak and the ace club
- 👤 **Player pages**: current form against the squad, a trend chart, maps next to their all-time numbers, a filterable match history with ratings and FACEIT match rooms, teammates, lifetime and playstyle statistics
- ⚔️ **Compare**: two players side by side with form, lifetime numbers, maps and every match they played together or against each other
- 🎚️ **One range for everything**: the last 7, 30 or 90 days, or the last 20, 50 or 100 matches, kept in the address so it can be shared
- 🌍 **Ten languages**: English, Ukrainian, Czech, German, Spanish, French, Italian, Dutch, Polish and Portuguese, each under its own address, with correct plurals, numbers and dates
- ⚙️ **Your way**: a settings panel with the theme (follows the system or a saved choice, without a flash on load) and the language
- ♿ **Accessible**: WCAG AA contrast, landmarks, sortable table headers, native radio groups and meters, keyboard-readable charts with data tables, checked with axe in every build
- 🔎 **Search-friendly**: canonical and `hreflang` links, generated Open Graph cards for every page and language, sitemap, robots rules and JSON-LD
- ⚡ **Fast and frugal**: prerendered pages, a shared cache for FACEIT responses, throttled and retried requests and a Lighthouse budget in CI
- 🛡️ **Safe**: the API key never leaves the server, FACEIT data is validated, strict security headers

<p align="center">
  <img src="./docs/images/mobile-dark.jpg" alt="The stats page on a phone" width="260" />
  <img src="./docs/images/mobile-player-light.jpg" alt="A player page on a phone, in Ukrainian and light mode" width="260" />
</p>

![A player page with the level, ELO progress and current form](./docs/images/player-dark.jpg)

![The standings with medals for the top three of every column](./docs/images/standings-dark.jpg)

![Two players compared side by side, with their record together and mirrored bars for every metric](./docs/images/compare-dark.jpg)

## ⚛️ Front-end

![TypeScript](https://skillicons.dev/icons?i=ts)
![Next.js](https://skillicons.dev/icons?i=nextjs)
![React](https://skillicons.dev/icons?i=react)
![SASS](https://skillicons.dev/icons?i=sass)

## 🧰 Tooling

![Node.js](https://skillicons.dev/icons?i=nodejs)
![Vitest](https://skillicons.dev/icons?i=vitest)
![GitHub Actions](https://skillicons.dev/icons?i=githubactions)
![Docker](https://skillicons.dev/icons?i=docker)
![Vercel](https://skillicons.dev/icons?i=vercel)

TypeScript 7 · Oxlint · Oxfmt · Vitest 5 · Testing Library · Playwright · axe · Lighthouse · React Compiler · Cache Components · CodeQL

## 🚀 Quick start

Requires **Node.js 24** or newer (26, the newest line, is recommended in `.nvmrc`) and a server-side key for the FACEIT Data API.

```bash
npm ci
cp .env.example .env
npm run dev
```

🛠️ Or with `make`, which lists every command with `make help`:

```bash
make setup                   # packages, .env from .env.example and the test browser
make dev                     # the dev server
make dev-mock                # the dev server against the mock API, no key needed
```

Fill in `FACEIT_API_KEY` and `FACEIT_PLAYERS` in `.env`, then open `http://localhost:3000`, which redirects to your browser's language.

> [!IMPORTANT]
> Use a **server-side** key from the [FACEIT developer portal](https://developers.faceit.com). Client-side keys are rejected, see the [FAQ](./docs/faq.md).

```bash
npm run check                # lint, format check, type check and unit tests in one go
npm run test:e2e             # browsers, accessibility and Lighthouse against a mock FACEIT API
npm run build && npm start   # production build
```

🐳 The same app runs in Docker, with an overlay for every environment, see [Deployment](./docs/deployment.md#-docker):

```bash
docker compose -f compose.yaml -f docker/development.yaml up --watch   # or: make dev-up
```

## 📚 Documentation

| Guide                                           | Topics                                                     |
| ----------------------------------------------- | ---------------------------------------------------------- |
| 🏁 [Getting started](./docs/getting-started.md) | API key, environment variables, scripts and project layout |
| ✨ [Features](./docs/features.md)               | Everything the squad, player and compare pages show        |
| 🏗️ [Architecture](./docs/architecture.md)       | Layers, data flow, FACEIT client, caching and rendering    |
| 🎨 [Design system](./docs/design.md)            | Tokens, themes, charts, colour rules and layout            |
| 🌍 [Localization](./docs/i18n.md)               | Languages, addresses, plurals, dates and adding a language |
| ♿ [Accessibility](./docs/accessibility.md)     | Semantics, keyboard, contrast modes and screen readers     |
| 🔎 [SEO](./docs/seo.md)                         | Metadata, Open Graph images, sitemap and structured data   |
| 🛡️ [Security](./docs/security.md)               | API key, headers, validation and supply chain              |
| 🧪 [Testing](./docs/testing.md)                 | Unit and browser tests, the mock API, axe and Lighthouse   |
| 🚀 [Deployment](./docs/deployment.md)           | CI, Vercel, Docker, self-hosting and caching               |
| 🏷️ [Releases](./docs/releases.md)               | Versions, branches, the changelog and environments         |
| 🤝 [Contributing](./docs/contributing.md)       | Workflow, code style and commit conventions                |
| ❓ [FAQ](./docs/faq.md)                         | Common questions                                           |

## 📌 Good to know

- 🔤 **Nicknames are case-sensitive.** Copy them into `FACEIT_PLAYERS` exactly as they appear on FACEIT.
- 🗃️ **Data refreshes every five minutes**, and one refresh serves every page, language and share card.
- 🎮 **Only 5v5 matches count**, up to the last 100 of each player.
- 🔒 **Nothing is tracked.** The only cookie remembers the language you picked, and the theme stays in your browser.

> [!NOTE]
> Data comes from the FACEIT Data API. This project is not affiliated with FACEIT.

## ✍️ Author

**[Illia Movchko](https://github.com/sacrificed666)**

## 🙏 Credits

- **[FACEIT Data API](https://docs.faceit.com/docs/data-api/data)**: players, matches, lifetime statistics and rankings
- **[country-flag-icons](https://gitlab.com/catamphetamine/country-flag-icons)**: country and language flags, served by the app itself
- **[Lucide](https://lucide.dev)**: the shapes behind some of the interface icons
- **[Montserrat](https://github.com/JulietaUla/Montserrat)**: the typeface, under the SIL Open Font License

## 📝 License

Licensed under the **[MIT License](https://choosealicense.com/licenses/mit/)**.
