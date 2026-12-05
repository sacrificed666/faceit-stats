# ✨ Features

## 🧭 Layout

Every page shares one header with the logo, the **Stats**, **Maps**, **Matches** and **Compare** tabs and the **Settings** button, and one footer with the author, the version, the data source and a link to the source code. On phones the four tabs leave the header for a tab bar at the bottom of the screen, an icon over a short word each, within reach of the thumb; it steps aside while a sheet or menu is open.

| Page                                  | What it shows                                                                 |
| ------------------------------------- | ----------------------------------------------------------------------------- |
| 📊 `/en` Stats                        | The podium and the ELO ladder, the squad figures, standings, rankings, trends |
| 🗺️ `/en/maps` Maps                    | The veto for any lineup over the map pool it comes from                       |
| 🕹️ `/en/matches` Matches              | Records, the latest matches and who plays together                            |
| 👤 `/en/players/<nickname>`           | One player in depth, compared with the rest of the squad                      |
| ⚔️ `/en/compare?a=<first>&b=<second>` | Two players head to head                                                      |

Every address starts with a language, see [Localization](./i18n.md). Below the page title, a bar across the page stays at the top of the screen while you scroll. It holds the **range** on the left and the page's sections on the right: tabs on wide screens with the one being read underlined, and below that one button that names the section being read and opens the list of them all. The range, the lineup and the language travel with every tab.

## 🎚️ Range

Every number on a page is calculated from one range, chosen in the toolbar:

| Range                            | Each player's matches                            |
| -------------------------------- | ------------------------------------------------ |
| 📅 Last **1** to **365** days    | Every CS2 match finished in those days           |
| 🔢 Last **1** to **100** matches | Their own most recent matches, **20** by default |

- 👆 One button names the range in words, such as **Last 20 matches**, on every screen. It opens a panel of two short lists, **By matches** (10, 20, 50, 100) and **By days** (24 hours, 7, 30, 90 days), with a tick on the current one, and **Your own**: a count with **−** and **+** and a Matches / Days switch. On phones the panel is a sheet from the bottom of the screen.
- ⏱️ A pick from a list applies at once and closes the panel; the steps and the field apply once they settle for a quarter of a second, and **Enter** takes the count and closes the panel.
- 🔗 The range is kept in the address (`?range=30d`, `?range=37`), so a link opens with the same view. Player and compare links carry it along.
- ⚡ FACEIT returns up to 100 matches per player and every range is calculated in the browser, so switching is instant.
- 🗓️ A day range compares everyone over the same period; a match range compares the same amount of play, even if one player plays daily and another once a month. A long day range of a busy player ends at their 100th match, which the panel says too.

> [!TIP]
> Share a link to show the same view: the range, the compared players and the language all live in the address.
> [!NOTE]
> Only **5v5** matches count. Wingman, 1v1 and other modes are left out of every statistic, and FACEIT returns at most the last 100 matches of each player.

## 📐 Metrics

FACEIT reports kills, deaths, assists, ADR, headshots, MVPs and multi-kill rounds for every match. Two more numbers are calculated from them:

- ⭐ **Rating 1.0**: the HLTV 1.0 rating of a match, from kills per round, rounds survived and multi-kill rounds, each measured against the average of professional play. **1.00** is an average game, **1.20** a strong one.
- 🛡️ **Rounds survived**: the share of rounds in which the player did not die.

## 🚦 Highlighted numbers

Wherever a metric stands on its own, in cards, charts and the data tables under them, a good value is **green** and a weak one **red**; everything in between keeps the normal colour. Wide tables colour only the rating and the column they are sorted by, so a row reads as numbers rather than a pattern of colours:

| Metric             | Green from | Red below |
| ------------------ | ---------- | --------- |
| ⭐ Rating          | 1.10       | 0.90      |
| 🎯 K/D             | 1.10       | 0.90      |
| 🔫 K/R             | 0.75       | 0.60      |
| 💥 ADR             | 85         | 70        |
| 💀 HS %            | 55 %       | 35 %      |
| 🛡️ Rounds survived | 40 %       | 28 %      |
| 🏆 Win %           | 55 %       | 45 %      |

Colour is never the only signal: the value itself is always printed, and the differences to the squad average carry an arrow.

## 🖼️ Map pictures

Every map name comes with the picture FACEIT shows for that map, taken from the players' lifetime map statistics: in the recent matches, the map pool, the match history and the compare page. A map without a picture shows its initials instead.

## 📊 Stats, Maps and Matches

The squad lives on three pages that share the header, the range and the section bar, so no page holds everything:

| Page       | Order | Block                    | What it shows                                                                   |
| ---------- | ----- | ------------------------ | ------------------------------------------------------------------------------- |
| 📊 Stats   | 1     | 🥇 Podium and ELO ladder | The three highest ELOs, and every player on one ELO line over the level bands   |
|            | 2     | 📊 Figures               | Squad K/D, win rate, matches played together and the hottest streak in one band |
|            | 3     | 🏆 Standings             | Every player in one sortable table, or as cards                                 |
|            | 4     | 📊 Rankings and trends   | One metric as bars against the average, and every player's form over time       |
| 🗺️ Maps    | 1     | 🧩 Veto                  | The maps to play and to ban for the squad or a lineup                           |
|            | 2     | 🗺️ Map pool              | Every player on every map, following the lineup                                 |
| 🕹️ Matches | 1     | 🏅 Records               | The eight records of the range                                                  |
|            | 2     | 🕹️ Recent matches        | The latest matches of the squad, filtered by player and map                     |
|            | 3     | 🤝 Playing together      | Party sizes and the duos                                                        |

### 🥇 Podium

The three players with the highest ELO stand on three steps, the first raised in the middle: avatar, nickname, ELO with the level, the rating of the range and the last five results. A step opens the player page.

### 🪜 ELO ladder

The squad's average ELO with its level, and the avatar of every player placed on one line by ELO, ringed in the colour of their level. Under the line run the bands of the FACEIT levels the squad covers, from the floor of the lowest player's level to a round number above the highest; a dashed line marks the average. Players close together climb into lanes above each other instead of covering one another, and every avatar opens its player page.

### 📊 Figures

| Figure             | Meaning                                                                           | Bar under it                 |
| ------------------ | --------------------------------------------------------------------------------- | ---------------------------- |
| 🎯 Squad K/D       | Mean of the players' average K/D, highlighted, and the best player                | Kills against deaths         |
| 🏆 Squad win rate  | Mean of the players' win rates, highlighted, and the best player                  | Wins against losses          |
| 🤝 Played together | Matches in which at least two squad members were on the same team, and their wins | Wins against losses together |
| 🔥 Hottest streak  | The longest win streak that is still running, and whose it is                     | One mark per win             |

The average ELO lives with the ladder rather than in the band, so no figure appears twice.

### 🏆 Standings

The leaderboard below (every metric, medals, the squad average) is the default view. **Cards** shows a compact card per player in the same order: avatar, nickname and flag, region ranking, level badge, ELO with a bar towards the next level (or the ELO above level 10), rating, K/D, ADR and win rate, the last five results and how long ago the last match was. The whole card opens the player page.

- ↕️ On wide screens the table sorts by its column headers; on phones and in the cards, a **Sort by** list does the same.
- 📱 On phones the table folds: the form and the sorted metric (or the rating) move under each name, so it fits without scrolling sideways.

### 🕹️ Recent matches

The latest matches of the whole squad in one table, newest first, with columns for the map, the result, the player, K-D-A, rating, K/D and ADR, so every number lines up with the ones above it:

- 🫂 A match that several squad members played is shown **once** and marked **Together**: the map, the result and the match room span a row for everyone who played.
- ⚔️ When squad members met on opposite teams, each side gets its own result and the match is marked **Squad vs squad**.
- 🔗 Every match has the map with its picture, how long ago it was and a link to the FACEIT match room; on phones each player shows K-D-A and the rating under the name, so the table fits the screen.
- 🔎 Three filters narrow the feed: one **player**, one **map**, and **Together** for the matches several squad members played. When the filters leave nothing, **Reset filters** brings every match back.
- ➕ Eight matches are shown at first, **Show more matches** adds eight more; a new filter starts again from eight.

![Recent matches, with matches played together shown once with both players](./images/activity-light.jpg)

#### 📋 The table of the standings

Every player with ELO, level, form, matches with the win-loss record, rating, K/D, K/R, ADR, headshot rate and win rate.

- ↕️ Every numeric column header is a button: the first click sorts from high to low, the next one reverses it.
- 🥇 Medals mark the top three of every column; ties share a place. ELO medals count every player, because ELO does not depend on the range.
- 💤 Players without matches in the range stay at the bottom in both sort directions and show a dash.
- ➗ The footer row shows the squad average.
- 📱 On tablets the table scrolls sideways while the player column stays in place; on phones it folds, see above.

### 📊 Rankings

Horizontal bars for one metric at a time (Rating, K/D, K/R, ADR, HS % or Win %), sorted from best to worst, with a vertical line for the squad average. Bars at or above the average are orange and the rest grey, so the line splits the squad at a glance.

### 📈 Trends

Small multiples: one chart per player, four or five in a row on wide screens and two on phones, all on the same scale and ordered from the best average down, so the shapes can be compared directly. Each chart shows the value of every match (Rating, K/D, K/R, ADR or HS %) and a **five-match rolling average**, with the squad average as a dashed reference. Hover, tap or use the arrow keys to read a single match in the readout above the chart, and open **Show data table** for the highlighted numbers: every player with their avatar, the average, the best and worst match and the last five, under a header that stays in view while the table scrolls.

The shared scale follows the usual spread of the values rather than the single highest one. A rare peak, such as one match with a K/D of 5.00 among values around 1, runs along the top edge of its chart under a small arrow, and the readout and the data table still give its exact value, so one outlier no longer flattens fifteen charts.

![Trend charts for every player on a shared scale](./images/trends-dark.jpg)

### 🗺️ Map pool

A heatmap with a row per player and a column per map, each column headed by the map picture and ordered by how often the squad plays it:

| Metric     | Colours                                          |
| ---------- | ------------------------------------------------ |
| 🏆 Win %   | Green above 50 %, red below, grey around 50 %    |
| 🎯 K/D     | Green above 1.00, red below                      |
| ⭐ Rating  | Green above 1.00, red below                      |
| 💥 ADR     | Green above 80, red below                        |
| 🔁 Matches | Darker orange for maps a player picks more often |

Every cell also prints the value and the number of matches, and the **Whole squad** row adds up all players. A cell reaches its full colour only from five matches on, so a map played once or twice stays pale instead of looking like a strength or a weakness.

#### 🧩 Lineup and veto

The **Veto** card at the top of the Maps page holds the avatars of the squad. Pick who is playing, and the veto and the map pool follow:

- 👥 The heatmap keeps only the picked players, and the last row adds them up as **Lineup of 3** instead of the whole squad. A note above it says so, and **Whole squad** in the card or in the map pool clears the pick.
- ✅ **Play** names the two best maps of the lineup, 🚫 **Ban first** the two weakest, each with its win rate and matches. Without a pick the veto is planned for the whole squad.
- ⚖️ Maps are ranked by win rate after adding five even matches to each, so 3-0 on a map does not beat 30-15 elsewhere. A map needs three matches to be named, and fewer than two such maps leave the veto empty with a note.
- 🔗 The lineup lives in the address (`?lineup=anna,Bohdan`), so a link opens the same plan; nicknames outside the squad are ignored.
- 🩶 Players left out fade to grey, and the picked ones carry a small orange tick, which grey avatars need too.

![The map pool heatmap with win rates per player and map](./images/maps-light.jpg)

### 🤝 Playing together

Two squad members who appear in the same match **with the same result** were on the same team. From that:

- 👥 **Win rate by lineup**: one band of figures, without squad mates, as a duo, trio, four-stack or five-stack, each with its record and a bar of wins against losses.
- 🫂 **Most played duos**: a card per pair, two by two on phones, with both faces and names, the highlighted win rate, the matches and record, a bar of wins against losses and when they last played together.

Only matches inside both players' ranges count, so a larger range finds more shared games.

### 🏅 Records

The best performances in the range as one list next to the veto, in two columns on wider screens. Each row names the record, the player and the result, map picture and date of the match, with the figure on the right and a link to the FACEIT match room:

| Record                | Rule                                         |
| --------------------- | -------------------------------------------- |
| ⭐ Best rating        | Matches of at least 13 rounds                |
| 🔫 Most kills         | Kills in one match                           |
| ⚡ Highest ADR        | Matches of at least 13 rounds                |
| 🎯 Best K/D           | Matches of at least 13 rounds                |
| 💀 Headshot machine   | Highest headshot rate with at least 15 kills |
| ⭐ Most MVPs          | MVP stars in one match                       |
| 🔥 Longest win streak | Consecutive wins inside the range            |
| 🎖️ Ace club           | Most five-kill rounds                        |

## 👤 Player page

| Section                   | Content                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 🪪 Profile                | Avatar, nickname, country, region ranking, the **last session** (matches, record and rating of the latest run of matches with breaks under two hours, and when it ended), links to the FACEIT and Steam profiles, level and ELO progress, and a **Compare** button                                                                                                                                                                                                                                                                                                      |
| 🪜 Place in the squad     | The ELO ladder of the squad with this player raised and ringed in the accent, and their place by ELO                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 📊 Current form           | Rating, K/D, K/R, ADR, HS %, rounds survived and Win % with the difference to the squad average and the lifetime value, the record and the current streak, the last ten results                                                                                                                                                                                                                                                                                                                                                                                         |
| 📈 Trend                  | One metric per match with a five-match rolling average and the squad average                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 🗺️ Maps                   | A card per map with the map picture, its name and the matches of the range, then win rate, K/D and ADR of the range in big figures with their change to all time (green above, red below), and the all-time numbers from FACEIT underneath; narrow cards shrink the figures instead of cutting a column                                                                                                                                                                                                                                                                 |
| 📜 Match history          | Date, map, result and score, K-D-A, rating, kills, K/D, K/R, ADR, HS %, MVPs, 3K, 4K and aces, the squad mates in the team and a link to the match room; sortable and filtered by map, result and kind of match (with or without the squad, close, overtime, 3K or more, best games); twenty matches at first and **Show more matches** for the next twenty; only the rating and the sorted column wear the good and weak colours; phones keep the match, score, one metric and the link, with K-D-A under the score, multi-kills under the date and the sort in a list |
| 🫂 Teammates              | Win rate with every squad mate, compared with the player's overall win rate: mates the player wins with at least as often are orange, the rest grey                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 🧬 Lifetime and playstyle | One band of all-time figures (matches, win rate, K/D, headshots, ADR and longest streak) and slanted meters for entry rate and success, clutches, flash success, sniper kills and utility damage                                                                                                                                                                                                                                                                                                                                                                        |
| 🔗 More from the squad    | Every other player in one panel of slim rows by ELO, with their place in the squad: two columns on phones, up to five on wide screens                                                                                                                                                                                                                                                                                                                                                                                                                                   |

Scores always show the player's team first. Nicknames in the address are matched without regard to case and redirect to the exact spelling; nicknames outside the squad answer with a 404.

## ⚔️ Compare

Two squad members side by side, picked from two lists that show each player's avatar and ELO, or opened from a player's **Compare** button. The pair is kept in the address (`?a=anna&b=Bohdan`), together with the range.

| Part              | Content                                                                                                                                                          |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 🥊 Contenders     | Avatar, level, ELO with the lead of the higher one, the progress to the next level and the last five results, and between them the score of form rows each leads |
| 🤝 Shared history | Matches on the same team with their record, and the head to head score of matches against each other, each on a bar of shares                                    |
| 📊 Form           | Matches, win rate, rating, K/D, K/R, ADR, headshots, rounds survived, kills and MVPs per match, multi-kills and aces                                             |
| 🧬 Lifetime       | All-time matches, win rate, K/D, headshots, ADR, entry success, 1v1 clutches, flash success, utility and streak                                                  |
| 🗺️ Maps           | Win rate on every map either player played in the range, the matches under it, with the map pictures                                                             |
| 📜 Shared matches | Every match both played, on the same team or as opponents, with both lines and the match room, ten at a time; when there are none, a way to the last 100 matches |

Form and lifetime sit side by side on wide screens. Each row is a tale of the tape: the values at the edges under the players' names, the metric in the middle over one bar split by the two players' shares, and the leader's value and part in orange; screen readers hear who is ahead. The rows keep their names on one line on phones. Picking the player who is already on the other side swaps the two, and **Swap players** flips them in one click.

![Two players compared side by side](./images/compare-dark.jpg)

## 🌍 Languages

English, Ukrainian, Czech, German, Spanish, French, Italian, Dutch, Polish and Portuguese. The **Settings** panel in the header switches the page and keeps the range and the players. Numbers, dates and relative times follow the language and the visitor's time zone. See [Localization](./i18n.md).

## ⚙️ Appearance

The **Settings** panel in the header has two sections: **Appearance** and **Language**.

- 🌗 **Appearance**: **Auto**, **Light** or **Dark**. Auto follows the operating system. The choice is stored in the browser and applied before the first paint, so pages never flash in the wrong theme, and the browser's address bar takes the same colour.
- ✨ Every device gets the full effects: the blurred, translucent range toolbar and profile panels and the cards that lift under the pointer.

See [Design system](./design.md#-effects-and-performance).

## 🔄 Data freshness

Pages are prerendered and regenerated in the background at most every five minutes, so a visit is always instant and the data is never more than a few minutes old. **Updated …** under the title shows when the data was fetched. If FACEIT is unreachable, the last good version stays online. See [Architecture](./architecture.md#-caching).

## 📴 Offline

When the connection drops, a notice says so and the page stays as it is; Next.js retries navigations once the connection returns. A page that cannot load at all shows **No connection** in the language of the address and reloads itself when the connection is back. The service worker behind it stores nothing but that page, so old stats are never shown as current.

## 🖨️ Printing

A printed page keeps the stats, tables and charts in dark text on white, even in the dark theme. The navigation, the settings, the range toolbar and the offline notice stay on screen, and no panel is split between two pages.

## ♿ Accessibility

Landmarks, a skip link, one `h1` per page, native radio groups for every switch, sortable headers with `aria-sort`, meters for progress, readable charts with tables and WCAG AA contrast in both themes. Details are in [Accessibility](./accessibility.md).
