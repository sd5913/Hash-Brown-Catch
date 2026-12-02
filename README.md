# Hash Brown Catch — Crunch Club

[![Latest release](https://img.shields.io/github/v/release/sd5913/Hash-Brown-Catch)](https://github.com/sd5913/Hash-Brown-Catch/releases/latest) ![Platforms](https://img.shields.io/badge/platform-Web%20%7C%20PWA%20%7C%20Android-blue) ![Languages](https://img.shields.io/badge/languages-4-informational) ![Built with p5.js](https://img.shields.io/badge/built%20with-p5.js-ed225d)

Catch golden hash browns, dodge burnt bites and chili bombs, and climb six kitchens in a pixel-art breakfast arcade.

**[Choose Your Edition](https://sd5913.github.io/Hash-Brown-Catch/play/)** · **[🌍 Play the Web Version](https://sd5913.github.io/Hash-Brown-Catch/game/)** · **[🎮 Play the App Edition Online](https://sd5913.github.io/Hash-Brown-Catch/app/)** (English, Simplified Chinese, Traditional Chinese, Italian)

**[Latest Release & Downloads](https://github.com/sd5913/Hash-Brown-Catch/releases/latest)**

**[📁 Download the App Edition Files (ZIP)](https://github.com/sd5913/Hash-Brown-Catch/releases/download/v1.0.0/Hash-Brown-Catch-v1.0.0-App-Edition.zip)** · **[⬇️ Download Android Test APK](https://github.com/sd5913/Hash-Brown-Catch/releases/download/v1.0.0/Hash-Brown-Catch-v1.0.0-Android-Test.apk)** · **[📲 Install from a Browser](app/README.md#install-from-your-browser)**

**[Project Record](docs/project-record.md)** · **[Team Board](https://github.com/orgs/sd5913/projects/6)**

[How to Play](#the-game) · [Web Screenshots](#web-version) · [App Screenshots](#app-edition-screenshots) · [Version Updates](#version-updates) · [Run Locally](#run-locally)

## The game

Six-stage Career, solo and same-screen VS/co-op, adjustable arcade difficulty, permanent local coins, a full cosmetic shop, pixel avatars and a local Hall of Fame. Switch among English, Simplified Chinese, Traditional Chinese and Italian using the language button in the header or a dialog.

- Move with mouse/touch, arrows or A/D. Space/P pauses; ESC exits; R replays from results.
- Golden catch: +10 score and +2 coins. Miss: -2; burnt catch: -10; bomb: -20. Score never drops below zero.
- Two-player: P1 uses A/D; P2 uses arrows or mouse. VS includes basket bumps; alternating co-op catches earn +5 relay score.
- Saves and rankings stay in the current browser. House targets are demo benchmarks.

- Career: Street Stall → Wallace → Burger King → McD → KFC → Blue Frog, with promotion targets, wage multipliers, bonuses and unlockable backgrounds.
- Upgrade catcher width, an automatic second catcher, magnet strength and chef skills using earned coins.
- Clocks add 5 seconds (15 extra maximum per round) and trigger golden-only Fever; coffee slows drops; cola provides a shield. The rare Spud Imp doubles round coins.
- Shop selections apply immediately. Manual backgrounds survive reload until a Career stage change restores the stage backdrop.
- Existing Stage 03 wallet, avatars and local scores migrate when a new-version save does not yet exist. Career upgrades start separately.

[Player guide](https://sd5913.github.io/Hash-Brown-Catch/game/delivery.html). [Automated logic and localization checks](docs/tests/).

## Screenshots

### Web Version

#### Web Homepage

![Web Version homepage showing the Blue Frog Bistro Career stage, game controls, and six-stage progression](docs/images/web-homepage.png)

_The web homepage shows the Blue Frog Bistro stage alongside the six-kitchen Career ladder._

#### Same-Screen Versus

![Versus match with two players, separate baskets and scores](docs/images/web-multiplayer.jpg)

_Two players share the playfield and compete with separate baskets and scores._

#### Pixel Potato Avatar Studio

![Avatar Studio with a pixel character preview and palette controls](docs/images/web-avatar.jpg)

_Preview a custom potato avatar and adjust its palette before saving it._

#### Upgrade Lab

![Upgrade Lab showing catcher, auto-bot, magnet and chef skill upgrades](docs/images/web-upgrades.jpg)

_Spend coins on a wider catcher, an auto-bot, a magnet, or chef skills._

---

### App Edition screenshots

#### Diner Lobby

![App lobby with Play, Shop, Avatar, Leaderboard and Settings](docs/images/app-lobby.jpg)

_Start a round or open the Shop, Avatar Studio, Leaderboard, and Settings from the lobby._

#### Four Game Modes

![Illustrated mode cards for Career, Solo Classic, Versus and Co-op](docs/images/app-mode-selection.jpg)

_Choose from illustrated cards for Career, Solo Classic, Versus, and Co-op._

#### Solo Classic in Fullscreen

![Fullscreen Solo Classic with falling hash browns and a catching basket](docs/images/app-gameplay.jpg)

_Catch falling hash browns and dodge hazards while tracking score, coins, and time._

#### Sound Settings

![App Settings with the Sound settings group expanded to show music and sound effects](docs/images/app-settings.jpg)

_Open Sound Settings to control background music and game sound effects independently._

[Browse historical screenshots in the project record](docs/project-record.md#historical-screenshots)

## Version updates

**3 December 2026 (HKT) · v1.0.0 official release.** Published the first tagged project release with Web and App editions, a standalone App ZIP and a debug-signed Android test APK. [Release notes and downloads](https://github.com/sd5913/Hash-Brown-Catch/releases/tag/v1.0.0).

**3 December 2026 (HKT) · Local launcher update (post-release).** The main branch now opens the edition selection page for local Web and App play. The v1.0.0 source snapshot remains unchanged.

**30 November 2026 · Arcade App Edition.** Following player feedback on 26 November, we built and published a standalone installable edition that launches from its own icon and requests fullscreen at the start of a round on supported devices. It adds a dedicated lobby, mode selection, separate local saves and four unlockable skins. [App guide](app/README.md) · [Development timeline](docs/project-record.md#development-timeline)

**Music and mode previews.** Both editions now play *Hash Brown Jamboree*, generated with Suno. Music starts after a player interaction. The App Edition's mode cards use four static pixel-art covers to illustrate Career progression, Solo Classic, Versus and Co-op.

**2 December 2026 · Audio controls and Android update.** Both editions now use a single in-game speaker menu with independent music and effects toggles. The [updated Android test APK](https://github.com/sd5913/Hash-Brown-Catch/releases/download/android-test-audio-controls/Hash-Brown-Catch-test.apk) includes the App audio controls.

**Install the PWA** from the browser using the [installation guide](app/README.md#install-from-your-browser). The ZIP contains the standalone web app files for local play. The Android test APK is debug-signed for direct installation. Google Play and App Store builds are not currently published.

## Team and development

| Member | GitHub | Focus |
| --- | --- | --- |
| CHEN Yueru (Crystal) | [@Crystalll0](https://github.com/Crystalll0) | Visual direction, prototyping, coordination, GitHub updates, website visual refinements and typography adjustments |
| MA Qianran (Renna) | [@maqianran](https://github.com/maqianran) | Internal testing and player feedback |
| LI Jiarui (Sherry) | [@SherryLi919](https://github.com/SherryLi919) | Game concept and interaction exploration |

**[Read the project record](docs/project-record.md)** for the dated timeline, design decisions, team contributions, feedback, review snapshots, known issues and next steps, all on one page. AI assisted with code implementation; team roles are documented separately from commit authorship.

## Run locally

Download and extract [the repository ZIP](https://github.com/sd5913/Hash-Brown-Catch/archive/refs/heads/main.zip). In the repository root:

- macOS/Linux: `python3 Launch-Game.py`
- Windows: `py -3 Launch-Game.py`

You can also use `Start-Game-Mac.command` on macOS or `Start-Game-Windows.bat` on Windows. The launcher opens the edition selection page (`/play/`), with direct access to the Web Version (`/game/`) and App Edition (`/app/`) on the same local server.

Python 3 and a modern browser are required. Keep the terminal open; Ctrl+C stops the server. Do not open the HTML with file://. All runtime assets are bundled; no npm installation or API key is needed.

## Repository guide

| Location | Purpose |
| --- | --- |
| `game/` | Web Version, source, assets and rule-check scripts |
| `app/` | Installable App Edition, offline assets and installation guide |
| `docs/project-record.md` | Consolidated development and assessment record |
| `docs/credits.md` | Asset sources, AI assistance and licenses |
| `docs/tests/` | Automated check results |
| `docs/import-manifest.json` | Original source-import provenance |
| `play/` | Game edition selection page |
| Root launch files and `index.html` | Local startup and legacy Web Version entry |

Optional checks: from `game/`, run `node check-stage.cjs`, `node check-rules.cjs`, `node check-progression.cjs`, `node check-innovations.cjs` and `node check-i18n.cjs`. See [recorded output](docs/tests/automated-results.txt) and [credits](docs/credits.md).

Final course deadline: **6 December 2026, 23:59 HKT**.

