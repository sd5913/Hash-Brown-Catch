# Hash Brown Catch — Crunch Club

[![Latest release](https://img.shields.io/github/v/release/sd5913/Hash-Brown-Catch)](https://github.com/sd5913/Hash-Brown-Catch/releases/latest)

Catch golden hash browns, dodge burnt bites and chili bombs, and climb six kitchens in a pixel-art breakfast arcade.

Four game modes · Four languages · Web, PWA & Android test build

**[Play Now](https://sd5913.github.io/Hash-Brown-Catch/play/)** · **[Latest Release & Downloads](https://github.com/sd5913/Hash-Brown-Catch/releases/latest)**

---

## Play & Download

| Edition | Access |
| --- | --- |
| Web | [Play in your browser](https://sd5913.github.io/Hash-Brown-Catch/game/) |
| App / PWA | [Play online](https://sd5913.github.io/Hash-Brown-Catch/app/) · [Installation guide](app/README.md#install-from-your-browser) |
| Standalone App | [Download ZIP](https://github.com/sd5913/Hash-Brown-Catch/releases/download/v1.0.0/Hash-Brown-Catch-v1.0.0-App-Edition.zip) |
| Android | [Download test APK](https://github.com/sd5913/Hash-Brown-Catch/releases/download/v1.0.0/Hash-Brown-Catch-v1.0.0-Android-Test.apk) |

The Android APK is debug-signed for direct playtesting; Google Play and App Store versions are not currently published.

## The game

- **Four modes:** Career, Single, same-screen Versus and Co-op.
- **Progression:** Six kitchens, promotion targets, coins, upgrades and unlockable environments.
- **Customisation:** Pixel Potato Avatar Studio, cosmetic shop, skins and backgrounds.
- **Arcade challenges:** Adjustable difficulty, power-ups, Fever Mode and local rankings.
- **Sound & language:** Independent music and effects controls; English, Simplified Chinese, Traditional Chinese and Italian.

### Controls

Move with mouse/touch, arrow keys or A/D. Press Space/P to pause, Esc to exit or R to replay. In two-player modes, P1 uses A/D and P2 uses arrows or mouse.

[Full player guide](https://sd5913.github.io/Hash-Brown-Catch/game/delivery.html)

<details>
<summary>Detailed game rules and progression</summary>

- Golden catch: +10 score and +2 coins. Miss: -2; burnt catch: -10; bomb: -20. Score never drops below zero.
- Versus includes basket bumps; alternating Co-op catches earn +5 relay score.
- Saves and rankings stay in the current browser. House targets are demo benchmarks.

- Career: Street Stall → Wallace → Burger King → McD → KFC → Blue Frog, with promotion targets, wage multipliers, bonuses and unlockable backgrounds.
- Upgrade catcher width, an automatic second catcher, magnet strength and chef skills using earned coins.
- Clocks add 5 seconds (15 extra maximum per round) and trigger golden-only Fever; coffee slows drops; cola provides a shield. The rare Spud Imp doubles round coins.
- Shop selections apply immediately. Manual backgrounds survive reload until a Career stage change restores the stage backdrop.
- Existing Stage 03 wallet, avatars and local scores migrate when a new-version save does not yet exist. Career upgrades start separately.

</details>

---

## Screenshots

### Web Version

| Web Homepage | Same-Screen Versus |
| :---: | :---: |
| ![Web homepage with Blue Frog Bistro and Career progression](docs/images/web-homepage.png) | ![Two-player Versus match](docs/images/web-multiplayer.jpg) |
| **Pixel Potato Avatar Studio** | **Upgrade Lab** |
| ![Pixel avatar editor](docs/images/web-avatar.jpg) | ![Equipment and skill upgrades](docs/images/web-upgrades.jpg) |

### App Edition

| Diner Lobby | Four Game Modes |
| :---: | :---: |
| ![App lobby](docs/images/app-lobby.jpg) | ![Career, Solo Classic, Versus and Co-op selection](docs/images/app-mode-selection.jpg) |
| **Fullscreen Gameplay** | **Sound Settings** |
| ![Solo Classic gameplay](docs/images/app-gameplay.jpg) | ![Independent music and effects settings](docs/images/app-settings.jpg) |

---

## Version updates

| Date (HKT) | Milestone |
| --- | --- |
| 3 Dec 2026 | Local launcher update: both editions accessible through the selection page on the main branch. The v1.0.0 source snapshot remains unchanged. |
| 3 Dec 2026 | **v1.0.0 official release:** Web and App editions, standalone ZIP and Android test APK. |
| 2 Dec 2026 | Unified speaker menu and separate music/effects controls; updated Android test build. |
| 30 Nov 2026 | Standalone Arcade App Edition, dedicated lobby, fullscreen support where available, separate local saves and four unlockable skins. |
| 30 Nov 2026 | Added the Suno-generated soundtrack *Hash Brown Jamboree* and refined the four illustrated mode covers. Music starts after player interaction. |

See the [development timeline](docs/project-record.md#development-timeline) for earlier iterations, feedback and design decisions.

---

## Run locally

Download and extract [the repository ZIP](https://github.com/sd5913/Hash-Brown-Catch/archive/refs/heads/main.zip). In the repository root:

- macOS/Linux: `python3 Launch-Game.py`
- Windows: `py -3 Launch-Game.py`

You can also use `Start-Game-Mac.command` on macOS or `Start-Game-Windows.bat` on Windows. The launcher opens the edition selection page (`/play/`), with direct access to the Web Version (`/game/`) and App Edition (`/app/`) on the same local server.

Python 3 and a modern browser are required. Keep the terminal open; Ctrl+C stops the server. Do not open the HTML with file://. All runtime assets are bundled; no npm installation or API key is needed.

<details>
<summary>Repository structure and automated checks</summary>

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

</details>

## Team and development

Developed collaboratively for SD5913 at The Hong Kong Polytechnic University using p5.js, JavaScript, HTML and CSS.

| Member | GitHub | Focus |
| --- | --- | --- |
| CHEN Yueru (Crystal) | [@Crystalll0](https://github.com/Crystalll0) | Visual direction, prototyping, coordination, GitHub updates, website visual refinements and typography adjustments |
| MA Qianran (Renna) | [@maqianran](https://github.com/maqianran) | Internal testing and player feedback |
| LI Jiarui (Sherry) | [@SherryLi919](https://github.com/SherryLi919) | Game concept and interaction exploration |

AI assisted with code implementation; team roles are documented separately from commit authorship.

### Project resources

| Resource | Contents |
| --- | --- |
| [Project record](docs/project-record.md) | Development timeline, design decisions, team contributions, feedback and historical screenshots |
| [Team board](https://github.com/orgs/sd5913/projects/6) | Planning and coordination |
| [Automated checks](docs/tests/) | Recorded logic and localisation checks |
| [Credits & licences](docs/credits.md) | Asset sources and AI assistance |

Final course deadline: **6 December 2026, 23:59 HKT**.
