# 🎨 Design system

## 💡 Principles

- 🔶 **FACEIT at heart**: a calm dark or light surface with FACEIT orange for everything interactive.
- 🔢 **Numbers first**: large proportional figures for headlines, tabular figures in tables, units in a quieter tone.
- 🧑 **Identity through faces**: players are recognised by their avatar and nickname, never by a colour, which keeps the data colours free for meaning.
- 📺 **A broadcast voice**: titles and big figures in heavy italic capitals, small capitals with wide tracking for labels, slanted orange stripes and bars, like the scoreboard of a CS2 broadcast. Nicknames keep their own case: it is part of the name.
- ✂️ **Cut corners**: panels, buttons, the range bar and segmented tracks lose their top-left and bottom-right corners (`chamfer`) instead of being rounded. Panels cut 1 rem, the range bar 0.625 rem, buttons 0.5 rem, icon buttons 0.375 rem; what sits inside a panel is nearly square (2-4 px). Avatars, level badges, medals and meters stay round.
- 🪶 **Quiet chrome**: hairline edges and gridlines, no decoration that is not data.
- 📱 **One layout for every screen**: the same markup reflows from phones to wide screens; nothing is duplicated for mobile.

## 🔤 Typography

**Montserrat** is loaded with `next/font` and self-hosted at build time. Only the Latin subset is preloaded; Latin Extended (Polish) and Cyrillic (Ukrainian) are fetched through `unicode-range` when a page needs them. The generated images use the same font from `src/shared/assets/fonts` (SIL Open Font License).

Only the upright Montserrat is loaded; the browser slants it for the italic headings and figures. They are mostly capitals and digits, where Montserrat's own italic looks the same, and leaving its files out saves 37 KB on every page and another 24 KB on Cyrillic ones, which keeps the Lighthouse byte budget.

| Role                | Style                                                                        |
| ------------------- | ---------------------------------------------------------------------------- |
| 🏷️ Page title       | 40-58 px, black italic capitals (`page-title`, `display`)                    |
| 📰 Section title    | 22-28 px, black italic capitals                                              |
| 🔢 Big figures      | 22-32 px, black italic, tabular figures                                      |
| 🏷️ Labels           | 11 px, extra bold capitals with wide tracking, muted (`label-caps`)          |
| 🧭 Navigation, tabs | 12-13 px, bold capitals; the chosen one gets an orange bar underneath        |
| 📋 Table cells      | 14 px, tabular figures                                                       |
| 🔖 Kicker           | 12 px, extra bold capitals in the accent, led by a slanted stripe (`kicker`) |

## 🎨 Tokens

All colours are CSS custom properties. They are defined once in the `light` and `dark` mixins of `src/shared/styles/_tokens.scss` and applied to `:root` in `src/app/globals.scss`; components read them with `var(--surface)` in their CSS modules, so there is no other palette to pick from.

| Token           | ☀️ Light              | 🌙 Dark               | Used for                                           |
| --------------- | --------------------- | --------------------- | -------------------------------------------------- |
| `plane`         | `#f3f3f0`             | `#0f1011`             | Page background                                    |
| `surface`       | `#fcfcfb`             | `#18191b`             | Cards and tables                                   |
| `raised`        | `#ffffff`             | `#202124`             | Tooltips                                           |
| `inset`         | `#ebeae6`             | `#26272a`             | Tracks, wells and placeholders                     |
| `ink`           | `#111110`             | `#f5f5f3`             | Primary text                                       |
| `ink-secondary` | `#4d4c48`             | `#c3c2b7`             | Secondary text                                     |
| `ink-muted`     | `#64635e`             | `#a09f98`             | Captions, axis labels                              |
| `accent`        | `#ff5500`             | `#ff5500`             | Selected controls, focus rings, skip link          |
| `accent-text`   | `#b33a0a`             | `#ff7a3d`             | Links and accent text                              |
| `data`          | `#eb6834`             | `#d95926`             | Bars, lines and meters                             |
| `data-muted`    | `#c3c2b7`             | `#4a4a46`             | Context series                                     |
| `good` / `bad`  | `#006300` / `#b42323` | `#3fbf3f` / `#f06a6a` | Wins and losses, differences, good and weak values |
| `div-positive`  | `#75cca7`             | `#007e57`             | Heatmap cells above the baseline                   |
| `div-middle`    | `#f0efec`             | `#383835`             | Heatmap cells at the baseline                      |
| `div-negative`  | `#ea6e52`             | `#c0453b`             | Heatmap cells below the baseline                   |

Every text token reaches **4.5:1** on the surfaces it sits on and every mark reaches **3:1**, measured with a contrast script rather than by eye.

## ✂️ Cut corners

`chamfer($cut)` cuts the corners with `clip-path`. A clip hides a border, an outer shadow and an outline beyond the shape, so the edge of a panel is drawn inside it: an inset 1 px shadow for the straight sides and two background layers from `chamfer-lines()` for the cut corners, both in `--edge`. `panel` and `chamfer-surface($cut, $fill)` set all of it at once; changing `--edge` warms the whole edge under a mouse. Focus rings of cut elements sit inside them (`outline-offset: -3px`), and in forced colours a real `CanvasText` border comes back.

| Look      | Where                                                                                 |
| --------- | ------------------------------------------------------------------------------------- |
| ✂️ Panel  | Every card and table, 1 rem cut, a fine edge and a soft orange light in the corner    |
| 🟧 Stripe | A 4 px orange band down the left of the figures band and the ELO card of a player     |
| ➖ Chosen | A soft orange fill, an orange bar along the bottom and orange words (`chosen`)        |
| 🔺 Slant  | Level bands, split bars and the kicker stripe lean like the italics (`skewX(-20deg)`) |

## 🧵 Styling

Every component has a CSS module next to it (`Name/Name.module.scss`) and joins class names with `cx()` from `shared/lib/cx.ts`. The shared Sass lives in `src/shared/styles`:

| File           | Contents                                                                                                                                                                                                               |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `_tokens.scss` | Colour tokens for both themes and for more contrast, fonts, easing, the layout width and the line heights of the type scale                                                                                            |
| `_mixins.scss` | Breakpoints (`from(md)`, `below(sm)`), `text(sm)` with its line height, `panel`, `chamfer`, `chamfer-surface`, `display`, `label-caps`, `chosen`, `hover`, `opaque`, `focus-ring`, `fit-grid`, `hide-in-print`, meters |
| `globals.scss` | (in `src/app`) The reset, the page background, the skip link, reduced motion, forced colours hooks and print rules                                                                                                     |

- 📏 Breakpoints are named once in `$breakpoints` (`xs` 30 rem up to `2xl` 96 rem) and used through `@include from(md)` or `@include below(sm)`, never as raw media queries.
- 🔤 Line heights are tokens (`--leading-sm`) because Sass would round `calc(1.25 / 0.875)`; `text($size)` sets the size and its line height together.
- 🪶 Base styles that a parent may override sit inside `:where()`, which keeps their specificity at zero, so the order of CSS modules in the bundle never decides a conflict.

## 🌗 Themes

The light tokens live on `:root`. The dark tokens are applied twice: inside `@media (prefers-color-scheme: dark)` for `:root:not([data-theme="light"])`, and for `:root[data-theme="dark"]`, so the system setting works without JavaScript and an explicit choice wins in both directions. An inline script in `<head>` copies a saved choice to `data-theme` before the first paint and gives the `theme-color` meta tags the same colour, so the browser's address bar matches a forced theme.

| Preference                  | What changes                                                                                                                                                         |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 🔆 `prefers-contrast: more` | Secondary and muted text move closer to the primary ink, and borders get two to three times stronger                                                                 |
| 🖥️ `forced-colors: active`  | Selected options use `Highlight`, data bars `Highlight` and `GrayText`, reference lines `CanvasText`, current links are underlined; heatmap cells keep their colours |
| 🐢 `prefers-reduced-motion` | Transitions, the fade-in of data and the skeleton pulse are switched off                                                                                             |

> [!TIP]
> All three can be tried in Chrome DevTools under **Rendering**, with the emulation options for `prefers-contrast`, `forced-colors` and `prefers-reduced-motion`.

## 📈 Data visualisation

| Job                          | Form                              | Colour                                                                                               |
| ---------------------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 🏆 Compare players           | Ranked horizontal bars            | One hue (`data`), names and values as text                                                           |
| 📈 Change over time          | Small multiples on a shared scale | `data` for the rolling average, `data-muted` for single matches, a dashed line for the squad average |
| 🗺️ Above or below a baseline | Heatmap                           | Diverging green ↔ red around a grey midpoint (50 % wins, 1.00 K/D), paler for small samples          |
| 🔁 How often                 | Heatmap                           | One hue, lighter to darker                                                                           |
| ✅ Win or loss               | Badges                            | `good` / `bad` **with** the letter W or L                                                            |
| 🚦 Good or weak value        | Coloured numbers                  | `good` from the metric's good threshold, `bad` below its weak one, the normal ink in between         |
| 🎚️ Progress                  | Meters                            | The level colour or `data` on an `inset` track                                                       |
| 🥊 Two players               | Mirrored bars from the centre     | `data` for the leader of the row, `data-muted` for the other                                         |

Rules that keep the charts honest and readable:

- 🎯 No colour per player. Ten players would need ten hues, and past eight they become indistinguishable, especially with colour blindness.
- 📏 Bars are at most 20 px thick with a rounded data end and a square baseline.
- ✏️ Lines are 2 px with round joins; gridlines are solid 1 px hairlines.
- 🏷️ Values are written as text next to every bar and inside every heatmap cell; the readout only adds detail.
- 🔍 A chart's readout floats above the plot, never over the lines it describes; a tap keeps it until the next tap elsewhere.
- 📋 Every chart has a data table or an equivalent text alternative.
- 🧮 Small samples are pale: a heatmap cell reaches its full colour only from five matches on, so one lucky game does not look like a strength.
- 📐 A shared scale follows the usual spread: `robustScale()` ends at Tukey's upper fence (the upper quartile plus one and a half spreads, at least twice the median) or at the highest rolling average and reference, whichever is higher. A peak above it is drawn along the top edge with a small arrow, and its value stays in the readout and the data table.
- 🚦 Values are coloured by fixed thresholds per metric, the same in every view, so a green K/D on a card is green in the leaderboard, the match history and the data tables too. The thresholds live next to the metric definitions; see [Features](./features.md#-highlighted-numbers).

### 🟢 Green and red for everyone

Green for above and red for below matches the rest of the interface, where wins and positive differences are green. Red and green are also the pair that people with red-green colour blindness (about one in twelve men) confuse most, so the two poles are chosen to stay apart for them too:

- 🧭 The green leans towards teal (OKLCH hue 165) and the red towards vermilion (hue 34), so they still differ on the blue-yellow axis that red-green colour blind eyes see.
- 🌗 In the light theme the green is lighter than the red, which adds a difference in lightness.
- 🔢 Every cell prints its value and the legend names both ends, so colour is never the only clue.

| Pair, light theme | Normal vision | Protanopia | Deuteranopia | Tritanopia |
| ----------------- | ------------: | ---------: | -----------: | ---------: |
| 🔵 Blue ↔ red     |          17.7 |       13.1 |         14.7 |       22.3 |
| 🟢 Green ↔ red    |          25.8 |       20.6 |         11.7 |       31.9 |

The numbers are OKLab distances between the two poles after simulating each kind of colour blindness (Machado et al.), where about 10 is easy to tell apart. Text on every cell keeps at least **4.6:1** in both themes.

> [!NOTE]
> The dark theme has less room: light text needs dark cells, so the two poles differ mainly in hue and stay around 7.7 apart for red-green colour blindness. The printed values carry the meaning there.

## 🧩 Components

| Component                   | Purpose                                                                                                                            |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `Section`                   | Titled region with description and actions                                                                                         |
| `SegmentedControl`          | Native radios in a `<fieldset>` with a `<legend>`, as small capitals on a cut track                                                |
| `StatTile`                  | Label, value with an optional unit word that wraps under it, difference and detail                                                 |
| `MetricValue`               | A metric formatted and coloured by its good and weak values                                                                        |
| `PlayerName`                | Avatar, nickname and flag; the nickname ends in an ellipsis only where nothing makes room for it, never in a table that scrolls    |
| `MapThumb`                  | The map picture next to a map name, or its initials                                                                                |
| `LevelBadge`                | FACEIT-style ring with the level number in the level colour                                                                        |
| `LevelProgress`, `Meter`    | Native `<meter>` styled with tokens                                                                                                |
| `BarList`                   | Ranked bars with an optional reference line                                                                                        |
| `LineChart`                 | SVG line chart with crosshair, readout and slider; a long date under it takes a second line                                        |
| `DataTable`                 | Collapsible table behind every chart, header kept in view                                                                          |
| `Picker`                    | A select of our own: a cut button, and a list with avatars, map pictures and hints in the top layer; `PickerGlyph` is an icon tile |
| `StatBand`                  | Figures in one band with an accent stripe, each with an optional split bar or row of marks (`BandSplit`, `BandMarks`)              |
| `ResultBadge`, `FormGuide`  | W/L badges and the last results                                                                                                    |
| `RankMedal`                 | Gold, silver and bronze place for the top three                                                                                    |
| `CompareRows`               | Two players per row with mirrored bars and the leader named                                                                        |
| `PlayerPicker`, `Contender` | The select for a side of the comparison and its player card                                                                        |
| `MapPool`                   | Diverging heatmap with a squad row and a legend                                                                                    |
| `Skeleton`                  | Pulsing placeholders and a spoken loading message                                                                                  |
| `Veto`, `VetoCard`          | The lineup picker, avatars as toggle buttons in a `<fieldset>`, and the maps to play and to ban, in a card of its own              |
| `Podium`                    | The three highest ELOs on three steps, the first raised in the middle, a large outlined place in each corner                       |
| `EloLadder`                 | Every player's avatar on one ELO line in lanes that keep them apart, over the bands of the FACEIT levels                           |
| `Standings`                 | The leaderboard table or the player cards in the same order, with a sort list for phones and for the cards                         |
| `SettingsButton`            | Sliders button that opens `SettingsDialog`                                                                                         |
| `SettingsDialog`            | Popover with the appearance and the languages                                                                                      |
| `Avatar`, `BackdropImage`   | Images that fall back gracefully when the CDN fails                                                                                |
| `EmptyState`                | A low icon and message for a section without data                                                                                  |
| `ExternalLink`, `Flag`      | Links that say they open a new tab, self-hosted flags                                                                              |

## 📐 Layout

- 📏 Content is centred with a maximum width of 80 rem and 16-32 px side padding.
- 🧱 Card grids pick their columns from the number of cards with `fitGrid()`, so ten players fill two rows of five instead of leaving two holes in a row of four. When a last row is short, its cards share the row evenly, also when they do not divide it: five map cards in three columns end in two halves, laid on six finer tracks. Spans fall back to the narrower breakpoint like the columns do, so a wide screen keeps the shared row too. A grid may ask for a lone last card to take the whole row (`lone`), as the trend charts do on phones, where two sit side by side and a narrow card puts the value under the name with a container query.
- 🥇 The squad is spread over three pages so none holds everything: Stats answers first with the podium next to the ELO ladder and one band of four figures, then the standings, rankings and trends; Maps holds the veto over the map pool; Matches the records, the feed and the duos. On phones each pair stacks, the figures sit two by two and the podium keeps its three steps, and the pages sit in a tab bar at the bottom of the screen.
- 💡 Panels stay solid and flat, with a soft orange light in their top corner; under a mouse their edge warms and the surface lights up where the pointer is (`PointerGlow`), and a press on a drawn button lights it for a moment in its own shape, cut corners included (`PressLight`). Cut shapes draw their whole edge as one frame inside the shape (`chamfer-frame`), and keyboard focus thickens that frame in orange (`chamfer-focus`) instead of a square outline the corners would clip.
- 🪜 The ELO ladder measures its own width: on a line under 420 px the avatars shrink to 22 px and the lanes to 27 px, so fifteen players around 2,600 ELO stay apart without a tower.
- 📏 A figure measured against the squad, such as a player's current form, can end in a `CompareScale`: the scale reaches as far past the metric's bad and good marks as they lie apart, its three stretches are red, plain and green, a fine line marks the squad's average and the player's dot takes the colour of its stretch.
- 🔥 Under a mouse rows, outlined and icon buttons and pickers warm to orange (`--hover`); icons of tiles, records, empty states, notices and the error screen sit on small tinted squares; ups and downs are tags tinted in their own colour; the sorted column's header wears the chosen look; trend charts glow softly under the average and ranking bars run along a faint rail.
- 🗜️ Blocks stay as tall as their content: lists share one panel with dividers instead of a card per row, side-by-side panels align to the top instead of stretching, and empty sections show one low line instead of a tall placeholder.
- 📊 Wide tables scroll sideways inside their card with the first column pinned, and a soft shadow at the edge shows there is more to see; the page itself never scrolls horizontally. On phones the recent matches fold K-D-A and the rating under each player, and the standings fold the form and the sorted metric (or the rating) under each name, so both fit without scrolling.
- 📌 The range bar runs the width of the page under the title and sticks to the top while scrolling: one button that says the range in words on the left, the sections on the right. The button opens two short lists and a count of your own, a sheet from the bottom on phones. On wide screens the bar holds a tab per section with the one being read underlined; narrower screens get one button that names that section and opens the list.
- 🎚️ On phones a segmented control takes the full width and shares it between its options, so six metrics fit without scrolling.
- 🪪 On phones the player avatar sits beside the name, and the compare page stacks the two pickers and shows the two players facing each other.
- 🧭 On phones the navigation moves to its own row under the logo. The settings panel opens under its button with CSS anchor positioning where supported, and as a bottom sheet below 640 px.
- 🌍 Long words in German, Dutch or Polish wrap instead of widening the page; every page is checked for sideways scrolling at 320 px, the width of a 1280 px window zoomed to 400 %.

## 🌊 Motion

Motion is limited to short colour and lift transitions on hover, and a quick fade-in of the data when the address asks for a range or players other than the prerendered default.

- 🎨 `--edge` is a registered colour (`@property`), so the edge of a cut shape warms as one: its sides (an inset shadow) and its cut corners (background layers) change together. `transition-colors` also carries the box shadow of the chosen bar.
- 🪄 What comes into a list fades in with a small rise (`enter`, through `@starting-style`): matches after a filter or **Show more matches**, the cards of the standings, the list of a picker.
- 📊 A list whose rows change order is drawn again as a whole: ranking bars grow together when the metric changes, because a row the browser moves would otherwise start its entry anew while the others glide.
- 🗺️ Under a mouse a map pool cell takes an accent edge and its player and map light up; an avatar on the ELO ladder shows its name and ELO on a small label instead of a slow native tooltip. With `prefers-reduced-motion: reduce`, transitions, the fade and the skeleton pulse are switched off and smooth scrolling becomes instant.

## ⚡ Effects and performance

The design is flat on purpose, so only a few things are expensive for a weak GPU: the translucent, blurred range toolbar that sticks to the top while scrolling, the blurred panels of the profile header and the player cards that lift under the pointer. Every device gets them; there is no lighter level to pick. Panels cast no shadow, since their cut corners would clip it: a fine edge drawn inside carries them, and `--shadow` is left for what floats, such as the sections menu and the settings. Components that must stay solid use the `opaque` mixin, which follows `prefers-reduced-transparency`.

Pictures of a fixed size (avatars and map thumbnails) give `next/image` a width and height and no `sizes`, so each offers a 1x and a 2x file instead of sixteen widths up to 3840 px; that alone took the squad page's HTML from 1.4 to 1.1 MB. Only the map cards of a player page are responsive, and `images.deviceSizes` stops at 1280 px, twice the widest of them.

The header tabs, the compare button, the logo and the player links on the podium, the ladder and the squad list are `IntentLink`s: they load their page once a pointer or the focus reaches them instead of as soon as they appear, so opening the stats page no longer fetches the maps, matches and compare pages for every visitor. A tap still finds the page loaded by the time it lands, since the pointer arrives first.

Every `Section` has `content-visibility: auto`, so the browser lays out and paints only the sections near the screen and keeps a placeholder of the last known height (`contain-intrinsic-size: auto 40rem`) for the rest. With the CPU slowed down four times, the overview of fifteen players spent 67 ms on layout and 27 ms on styles instead of 163 and 108, and its largest paint came at 540 ms instead of 770. The paint containment that comes with it would cut the soft shadows of panels at the edge of a section, so a section reaches 1 rem past its sides and 2.5 rem below its content with padding that a negative margin of the same size takes back; nothing moves. A smooth scroll aims at a place worked out from those placeholders, so a jump from the range toolbar first renders every section for a moment (`data-jumping` on `<html>`), and a page opened with a section in its address (`/en#maps`) does the same until it has loaded; afterwards the placeholders keep the real heights. Text inside skipped sections can still be found with the browser's search, and printing renders every section.

## 🔶 Brand mark

The logo is a rounded square with an orange gradient from `#ff9a4d` to `#ff4a00`, a soft white sheen across the top and a bold near-black **F**. The glyph is drawn from rectangles instead of a font, so the favicon, the header, the Apple touch icon and the Open Graph cards look the same everywhere. It deliberately does not reuse FACEIT's own logo.

## 🖼️ Iconography

Icons are a small set of 24 px stroke icons listed as paths in `Icon/icons.ts`, some of them following [Lucide](https://lucide.dev) (credited in `LICENSE`), drawn by `Icon.tsx` and inheriting the text colour. They are hidden from assistive technology unless they carry meaning on their own.
