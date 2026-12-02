# Hash Brown Catch — Crunch Club

Catch golden hash browns, dodge burnt bites and chili bombs, and climb six kitchens in a pixel-art breakfast arcade.

**[Play the Web Version](https://sd5913.github.io/Hash-Brown-Catch/game/)** · **[Play the App Edition](https://sd5913.github.io/Hash-Brown-Catch/app/)**

[English](https://sd5913.github.io/Hash-Brown-Catch/game/?lang=en) · [简体中文](https://sd5913.github.io/Hash-Brown-Catch/game/?lang=zh) · [繁體中文](https://sd5913.github.io/Hash-Brown-Catch/game/?lang=zh-HK) · [Italiano](https://sd5913.github.io/Hash-Brown-Catch/game/?lang=it)

[Install from a browser](app/README.md#install-from-your-browser) · [App files (ZIP)](https://github.com/sd5913/Hash-Brown-Catch/archive/refs/heads/arcade-download.zip) · [Android test APK](https://github.com/sd5913/Hash-Brown-Catch/releases/download/android-test-v1.0.0/Hash-Brown-Catch-test.apk)

[Project record](docs/project-record.md) · [Team board](https://github.com/orgs/sd5913/projects/6)

## Screenshots

### Web Version

![Browser game with a Career shift, score and time displays, and the mode selector alongside](docs/images/web-career.jpg)

*Career starts at the Street Stall. The game and mode selector share the browser page.*

<details>
<summary>More Web Version screenshots · Versus, Avatar Studio and Upgrade Lab</summary>

![Two players use separate catching baskets on the same screen](docs/images/web-multiplayer.jpg)

*Same-screen Versus with separate baskets and scores.*

![Pixel Potato Avatar Studio with a character preview and palette controls](docs/images/web-avatar.jpg)

*Customize a character in the Pixel Potato Avatar Studio.*

![Upgrade Lab showing catcher, auto-bot, magnet and chef skills](docs/images/web-upgrades.jpg)

*Spend coins on gear and automation in the Upgrade Lab.*

</details>

### App Edition screenshots

![App lobby with Play, Shop, Avatar, Leaderboard and Settings](docs/images/app-lobby.jpg)

*The App Edition opens in a dedicated diner lobby.*

<details>
<summary>More App Edition screenshots · Four modes, fullscreen play and settings</summary>

![Illustrated mode cards for Career, Solo Classic, Versus and Co-op](docs/images/app-mode-selection.jpg)

*Choose from four illustrated mode cards.*

![Fullscreen Solo Classic round with falling hash browns and a catching basket](docs/images/app-gameplay.jpg)

*Play Solo Classic in fullscreen on supported devices.*

![App settings with language, music, sound, fullscreen and install options](docs/images/app-settings.jpg)

*Change language and audio, set fullscreen preferences, or install the App Edition.*

</details>

[Browse historical screenshots in the project record](docs/project-record.md#historical-screenshots)

## Version update · 30 November 2026

**Arcade App Edition.** Following player feedback on 26 November, we built and published a standalone installable edition that launches from its own icon and requests fullscreen at the start of a round on supported devices. It adds a dedicated lobby, mode selection, separate local saves and four unlockable skins. [App guide](app/README.md) · [Development timeline](docs/project-record.md#development-timeline)

**Music and mode previews.** Both editions now play *Hash Brown Jamboree*, generated with Suno. Music starts after a player interaction. In both editions, the in-game speaker menu lets players toggle background music and sound effects separately. The App Edition's mode cards use four static pixel-art covers to illustrate Career progression, Solo Classic, Versus and Co-op.

**Install the PWA** from the browser using the [installation guide](app/README.md#install-from-your-browser). The ZIP contains the standalone web app files for local play. The Android test APK is available from GitHub Releases. Google Play and App Store builds are not currently published.

## The game

Six-stage Career, solo and same-screen VS/co-op, adjustable arcade difficulty, permanent local coins, a full cosmetic shop, pixel avatars and a local Hall of Fame. Switch among English, Simplified Chinese, Traditional Chinese and Italian using the language button in the header or a dialog.

- Move with mouse/touch, arrows or A/D. Space/P pauses; ESC exits; R replays from results.
- Golden catch: +10 score and +2 coins. Miss: -2; burnt catch: -10; bomb: -20. Score never drops below zero.
- Two-player: P1 uses A/D; P2 uses arrows or mouse. VS includes basket bumps; alternating co-op catches earn +5 relay score.
- Saves and rankings stay in the current browser. House targets are demo benchmarks.

Web version release: **19 November 2026**. Imported from the supplied complete build, originally packaged under a 3 December review folder. The release date does not change Git commit history.

- Career: Street Stall → Wallace → Burger King → McD → KFC → Blue Frog, with promotion targets, wage multipliers, bonuses and unlockable backgrounds.
- Upgrade catcher width, an automatic second catcher, magnet strength and chef skills using earned coins.
- Clocks add 5 seconds (15 extra maximum per round) and trigger golden-only Fever; coffee slows drops; cola provides a shield. The rare Spud Imp doubles round coins.
- Shop selections apply immediately. Manual backgrounds survive reload until a Career stage change restores the stage backdrop.
- Existing Stage 03 wallet, avatars and local scores migrate when a new-version save does not yet exist. Career upgrades start separately.

[Player guide](https://sd5913.github.io/Hash-Brown-Catch/game/delivery.html). [Automated logic and localization checks](docs/tests/) are available; full browser/device retesting remains outstanding.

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

Python 3 and a modern browser are required. Keep the terminal open; Ctrl+C stops the server. Do not open the HTML with file://. All runtime assets are bundled; no npm installation or API key is needed.

## Repository guide

| Location | Purpose |
| --- | --- |
| `game/` | Playable game, source, assets and rule-check scripts |
| `docs/project-record.md` | Consolidated development and assessment record |
| `docs/credits.md` | Asset sources, AI assistance and licenses |
| `docs/tests/` | Automated check results |
| `docs/import-manifest.json` | Original source-import provenance |
| Root launch files and `index.html` | Local startup and online entry |

Optional checks: from `game/`, run `node check-stage.cjs`, `node check-rules.cjs`, `node check-progression.cjs`, `node check-innovations.cjs` and `node check-i18n.cjs`. See [recorded output](docs/tests/automated-results.txt) and [credits](docs/credits.md).

Final course deadline: **6 December 2026, 23:59 HKT**.

