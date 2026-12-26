# Project Spillways — Game Design Document

## Contents

- [Identity](#identity)
- [Summary](#summary)
- [Hook](#hook)
- [Design pillars](#design-pillars)
- [Core loop](#core-loop)
- [Gameplay systems](#gameplay-systems)
- [Progression & economy](#progression--economy)
- [Story & world](#story--world)
- [Interface & controls](#interface--controls)
- [Art style](#art-style)
- [Audio](#audio)
- [Content inventory](#content-inventory)
- [Scope & open questions](#scope--open-questions)
- [Technical notes](#technical-notes)

## Identity

Project Spillways is a desktop arena survival game built on automatic combat and a floating weapon arsenal, drafted as a single-player demo with one arena and 10–15 minute runs. The identity is stated plainly in the repository's own README and reinforced by its approved design document; engine and platform come from the Unity project configuration and build tooling.

- Title: **Project Spillways** (repository `Unity_KawaiiSurvivors`), per `README.md` and `docs/Project-Spillways-GDD.md`.
- Genre: arena survival with wave preparation — "A desktop arena survival game built around automatic combat and a floating weapon arsenal" (`README.md`).
- Engine: Unity `6000.7.0f1` (`ProjectSettings/ProjectVersion.txt`), Universal Render Pipeline (`Packages/manifest.json`).
- Platform: Windows demo with packaged macOS validation (`docs/Project-Spillways-GDD.md`, §1); desktop controls are keyboard, arrows and gamepad (`README.md`).
- Product stage: approved demo design baseline, Revision 3.3 (`docs/Project-Spillways-GDD.md`), with all 13 implementation tickets shipped (`docs/gameplay-candidates.md`).
- Audience & goals: _Not found in the codebase — not derivable from code._

## Summary

The README's own description is the backbone of this section: a run-based survival game where the player picks a class, survives escalating waves, shops between waves, and defeats the guardian. Code and data back the description directly — the run structure lives in the `GameState` machine, the waves in serialized wave configs, and the arsenal in ScriptableObject weapon data.

- "One 10–15 minute run: pick a class, survive escalating waves, shop between waves, defeat the guardian" (`README.md`).
- The demo contains one arena, three starter classes plus an unlockable fourth, eight-plus weapons and a guardian finale (`docs/Project-Spillways-GDD.md`, §1; character data `Assets/Resources/Data/Characters/` holds Dave, Pop, Smirk and Snark; nine weapon data assets in `Assets/Resources/Data/Weapons/`).
- Weapons aim and fire automatically; movement is the only required combat input (`README.md`; `docs/Project-Spillways-GDD.md`, §4).
- References: Unity `6000.7.0f1`, URP `17.7.0`, Input System `6.7.0`, 2D tooling packages and Test Framework `1.9.0` (`Packages/manifest.json`, `ProjectSettings/ProjectVersion.txt`).

## Hook

What makes the game different is stated in its own design documents rather than left implicit, and the recent git history shows the differentiating mechanics landing one by one. The claimed hooks are wave-die powerups, the visible six-slot arsenal and paused build decisions — none of them invented here.

- "Movement-based survival, a visible six-slot floating arsenal, and meaningful paused build decisions form the core experience" (`docs/Project-Spillways-GDD.md`, §1).
- Genre positioning: Brotato-style wave preparation plus Vampire Survivors-style automatic combat, with original D&D-inspired classes, fantasy weapons and dice powerups (`docs/Project-Spillways-GDD.md`, §1).
- The prioritization rubric ranks "fidelity to the approved core experience (movement survival, visible six-slot arsenal, meaningful paused build decisions)" above novelty and cost (`docs/gameplay-candidates.md`).
- Recent history shows the signature mechanics shipping as differentiators: craftable d6 faces, fate-point rerolls, weapon evolutions, set bonuses, class lens and Ward Threat tiers (`git log --oneline`, late-2026 tickets 02–13).

## Design pillars

No document carries a heading literally named "pillars", so these are read off the approved-experience language the planning docs apply as their ranking rubric — the priorities are explicit in prose even where the word is not.

- **Movement survival**: weapons attack automatically, movement is the only required combat input, manual aim and dodge are outside the demo (`docs/Project-Spillways-GDD.md`, §4).
- **Visible six-slot floating arsenal**: the survivor's equipped weapons are always shown; six equip positions are defined in the glossary (`GLOSSARY.md`) and enforced by the set-bonus threshold top (`Assets/Scripts/SetBonuses.cs`).
- **Meaningful paused build decisions**: waves are separated by paused upgrade, shop and dice phases; upgrades, purchases and the dice roll all commit during the pause (`docs/Project-Spillways-GDD.md`, §5 and §8; state machine in `Assets/Scripts/Managers/GameManager.cs`).
- **Honest choice screens**: skip pays a stated consolation, banish removes an offer for the run, reroll cost and fate balance show before every roll (`docs/Project-Spillways-GDD.md`, §2; fate economy in `Assets/Scripts/Managers/DiceManager.cs`).

## Core loop

The minute-to-minute loop is a state machine: select a class, roll preparation, fight a timed wave, clean up, level up, shop, and repeat until the guardian falls. Each state transition is explicit code, and the design docs describe the same chain, so loop and spec agree.

- States: `MENU → WEAPONSELECTION → GAME → CLEANUP → WAVETRANSITION → SHOP → DICE → GAME …` ending in `STAGECOMPLETE` or `GAMEOVER` (`Assets/Scripts/Enums.cs`, `GameState`).
- A wave runs on a serialized `waveDuration` timer; spawn segments open in percentage windows of that timer at a per-segment `spawnFrequency`, with an elite spawning at `eliteAt` percent (`Assets/Scripts/Managers/WaveManager.cs`).
- The final wave starts the guardian phase immediately — no survival timer gates the boss, and victory lands when the guardian and every remaining enemy have fallen (`Assets/Scripts/Managers/WaveManager.cs`, citing GDD line 160; `docs/Project-Spillways-GDD.md`, §7).
- Cleanup is a visible 0.75-second beat before preparation begins (`Assets/Scripts/Managers/WaveManager.cs`, `cleanupDuration`).
- Between waves the player resolves level-ups, shops, then rolls the wave die; the next wave cannot start until the dice step is confirmed (`Assets/Scripts/Managers/GameManager.cs`, `StartGame` gates on `DiceManager.Resolved`).
- Loot is collected automatically after cleanup, before upgrades and shop open (`docs/Project-Spillways-GDD.md`, §6; drop reset in `Assets/Scripts/Managers/WaveManager.cs`).
- Endless mode: after victory the banner can continue into a cycling run of the same wave configs with no guardian and absolute wave numbering (`Assets/Scripts/Endless.cs`).

## Gameplay systems

One bullet per system found in code, each with its path; tuning values are quoted from their source. All values marked provisional by the code itself await a balance pass.

- **Wave scheduling** — segment windows, elite timing and guardian finale in `Assets/Scripts/Managers/WaveManager.cs`; wave data assets in `Assets/Gameplay/Data/` (Wave2, Wave3, Arcane Club, Floating Club).
- **Automatic weapon combat** — `Weapon`, `RangeWeapon` and `Bullet` under `Assets/Scripts/Weapons/`; each weapon targets the nearest enemy in range (`docs/Project-Spillways-GDD.md`, §4).
- **Weapon stat and price scaling** — every stat, purchase price and recycle price scales by `multiplier = 1 + (float)level / 3` (`Assets/Scripts/Weapons/WeaponStatsCalculator.cs`), applied to `WeaponDataSO.BaseStats` (`Assets/Scripts/Scriptable Objects/WeaponDataSO.cs`).
- **Shop offer generation** — four distinct weapon offers with no repeated type, owned weapons offered as one-tier upgrades capped before Tier 4, a separate healing offer, per-visit refresh ramp, and offer locks that carry into exactly one next visit (`Assets/Scripts/Shop/ShopManager.cs`).
- **Weapon merging** — two copies of an equipped weapon merge into one upgrade; the survivor inherits both copies' combined coin investment; partners only merge below level 3 (`Assets/Scripts/Managers/WeaponMerger.cs`).
- **Wave die and dice powerup** — the die holds up to four distinct crafted faces (`MaxFaces = 4`), each face rolls `Random.Range(1, 7)`, Luck faces are excluded from crafting, and one free reroll is followed by escalating fate-point rerolls (`Assets/Scripts/Managers/WaveDie.cs`, `Assets/Scripts/Managers/DiceManager.cs`).
- **Weapon evolutions** — one recipe per starter weapon: raise the weapon to Tier 4 (0-based level 3) and craft the matching catalyst face, e.g. Ouchie → Attack, LeStab → CriticalChance (`Assets/Scripts/EvolutionRecipes.cs`).
- **Family set bonuses** — melee/ranged thresholds at 2/4/6 slots by default, 1/3/5 for the class's favoured family, 1/2/3 for the rule-breaker; melee steps pay Armor +1/+2/+3, ranged steps pay AttackSpeed +4/+8/+12 (`Assets/Scripts/SetBonuses.cs`).
- **Class lens** — Dave = Warrior (melee/armor), Pop = Rogue (melee/speed), Smirk = Mage (ranged/range); Snark is the rule-breaker with five weapon slots and halved thresholds, unlocked when every other roster character has a class-trial win (`Assets/Scripts/ClassLens.cs`; characters in `Assets/Resources/Data/Characters/`).
- **Class trials** — per-class guardian-victory counts with veteran badges and threat-trial constraint tracking (`Assets/Scripts/ClassTrials.cs`; `git log` ticket 13).
- **Ward Threat mutator ladder** — five tiers (T0 base) multiply ordinary enemy spawn health by `1 + 0.25 × tier`; winning at tier N unlocks N+1, persisted with range-checked save keys (`Assets/Scripts/WardThreat.cs`).
- **Endless scaling** — provisional `+15%` ordinary spawn health per endless wave past the guardian, flagged in-code for its own tuning pass (`Assets/Scripts/Endless.cs`, `MultiplierFor`).
- **Drops** — chest drop chance is a serialized 0–100 value; the guardian drops no loot; candy (coins) and chests are pooled (`Assets/Scripts/Drops/DropManager.cs`); GDD: chests give 10 coins plus, in Waves 1–7, one lasting upgrade choice (`docs/Project-Spillways-GDD.md`, §6).
- **Player stats** — twelve stats (`Attack` … `LifeSteal`) in `Assets/Scripts/Enums.cs`; `PlayerStatsManager` keeps permanent addends, temporary wave bonuses and set bonuses in separate buckets so run upgrades and wave bonuses can never blur (`Assets/Scripts/Managers/PlayerStatsManager.cs`).
- **Pause and focus handling** — alt-tab during live combat auto-pauses; menus, shop and dice are already stopped states (`Assets/Scripts/Managers/GameManager.cs`, `OnApplicationFocus`).

## Progression & economy

Progression runs inside a single run (levels, upgrades, tiers) plus small cross-run records (Ward Threat unlocks, endless bests, class-trial wins); the economy is coins for the shop, gems for XP, and fate points for rerolls. Persistence uses the Sijil save library under namespaced keys.

- Coins are the shop currency, gems provide XP; a wave's economy targets roughly two cheap weapon purchases or one strong one, with healing priced near one inexpensive weapon (`docs/Project-Spillways-GDD.md`, §6).
- Weapon purchase and recycle prices scale by `1 + level / 3` from `PurchasePrice`/`RecyclePrice` on the data asset (`Assets/Scripts/Weapons/WeaponStatsCalculator.cs`, `Assets/Scripts/Scriptable Objects/WeaponDataSO.cs`).
- Selling refunds 50% of coins actually invested, rounded down; the class starting weapon counts as zero investment; the final equipped weapon cannot be sold (`docs/Project-Spillways-GDD.md`, §6).
- Healing restores 25% of max health, once per shop visit, disabled at full health; the implementation carries a placeholder price of 30 coins explicitly marked "GDD gives no healing price — placeholder for 5518 balance tuning" (`Assets/Scripts/Shop/ShopManager.cs`).
- Shop refresh price rises with successive refreshes inside one visit and resets at the next visit (linear-ramp placeholder, tuning ticket 5518) (`Assets/Scripts/Shop/ShopManager.cs`).
- Fate economy: start at 0 each run, +1 fate for ending a wave without using the free reroll, rerolls cost 1 then +1 each within a wave, resetting next wave (`docs/Project-Spillways-GDD.md`, §2; minting and cost logic in `Assets/Scripts/Managers/DiceManager.cs`).
- Level-up and chest upgrade choices can be spent as permanent stats or crafted as die faces; the wave die's bonus is temporary and expires with its wave (`docs/Project-Spillways-GDD.md`, §2 and §5; separation enforced in `Assets/Scripts/Managers/PlayerStatsManager.cs`).
- Cross-run persistence: Ward Threat unlocked tier and per-tier best times, endless depth best, and settings state survive restarts via Sijil keys (`Assets/Scripts/WardThreat.cs`, `Assets/Scripts/Endless.cs`, `Assets/Scripts/Managers/SettingsManager.cs`), covered by `Assets/Tests/PlayMode/SettingsPersistenceTest.cs`.
- Finale XP and coins contribute to results but grant no further upgrade screens (`docs/Project-Spillways-GDD.md`, §4).

## Story & world

Narrative exists entirely in the approved design document rather than in code or content assets: the arena is the Hollow Court, the boss is the Hollow Warden, and three lines of screen copy are written. No dialogue, story or lore assets were found anywhere under `Assets/`.

- Arena: "The Hollow Court, a ruined fortress courtyard"; final boss "The Hollow Warden", with "guardian" kept as the mechanical role name (`docs/Project-Spillways-GDD.md`, §3).
- Tone: original dark fantasy with playful characters, exaggerated weapons, an eerie undercurrent, stylized combat without graphic gore (`docs/Project-Spillways-GDD.md`, §3).
- Screen copy is fully drafted: opening ("Something stirs beneath the Hollow Court…"), victory ("The Warden falls. The Court grows quiet—for now.") and defeat ("The Court claims another challenger…") (`docs/Project-Spillways-GDD.md`, §3).
- Classes are archetypes without personal names in the design baseline (Warrior, Rogue, Mage), though the data assets use working names Dave, Pop, Smirk and Snark (`docs/Project-Spillways-GDD.md`, §3; `Assets/Resources/Data/Characters/`).
- Scene structure: one game scene `Assets/Scenes/_GameScene.unity` plus `SampleScene.unity` (boot smoke test) and `DemoScene.unity`.
- Where will the opening/victory/defeat copy live in code — is any of it implemented yet, given no text or dialogue assets exist under `Assets/`?

## Interface & controls

The control scheme is one input asset plus a manager-driven UI layer; the design document specifies far more interface than the code visibly exposes, so findings and the gap are separated below.

- Input: WASD/arrow keys or gamepad left stick on desktop, on-screen joystick on mobile, weapons aim and fire automatically (`README.md`).
- Action map `Player` in `Assets/Input/InputSystem_Actions.inputactions` defines `Move` (Vector2), `Look` (Vector2), `Attack`, `Interact` (Hold), `Crouch` and `Jump`. The README's controls description mentions only movement — the extra actions suggest the asset began from Unity's default template, likely unused in play.
- UI layer: character selection (`Assets/Scripts/UI/CharacterSelectionManager.cs`), shop and offers (`Assets/Scripts/Shop/ShopManagerUI.cs`), results (`Assets/Scripts/UI/ResultsDisplay.cs`), stats and set-progress display (`Assets/Scripts/UI/PlayerStatsDisplay.cs`, `Assets/Scripts/UI/StatContainer.cs`), currency (`Assets/Scripts/UI/CurrencyText.cs`), ward-threat selection (`Assets/Scripts/UI/WardThreatSelector.cs`); scene orchestration via `Assets/Scripts/Managers/UIManager.cs` and `Assets/Scripts/Managers/WaveManagerUI.cs`.
- Settings: SFX and music toggles with persisted state, privacy-policy button, credits panel (`Assets/Scripts/Managers/SettingsManager.cs`), audio state consumed by `Assets/Scripts/Managers/AudioManager.cs`.
- The design document additionally specifies remapping with conflict detection, Swap/Cancel, Restore Defaults, focus preservation and short dismissible onboarding (`docs/Project-Spillways-GDD.md`, §8) — are those implemented? None of them appear among `SettingsManager`'s exposed controls in the portion read.
- Game-state broadcast: every listener resolves live at each `GameState` broadcast so hidden panels still hear states (`Assets/Scripts/Managers/GameManager.cs`).

## Art style

What is visible is a stylized low-poly 2D/3D kit assembled from purchased packs, with a palette ScriptableObject for level colors; the aesthetic judgement itself is a human call and is not restated as fact here.

- Asset base: Synty POLYGON packs (`Assets/Synty/PolygonGeneric`, `Assets/Synty/PolygonParticleFX`) and an Asset Store haul under `Assets/Asset Store/` — the tree holds roughly 2,935 `.fbx` and 2,608 `.png` files, the large majority vendor content.
- Palette handling: `PaletteSO` defines `LevelColors` and `LevelOutlineColors` arrays (`Assets/Scripts/Scriptable Objects/PaletteSO.cs`).
- Rendering: URP with Shader Graph (`Packages/manifest.json`); 22 shader graphs, 670 materials in the tree.
- Sprites: TextMesh Pro font/sprite resources (`Assets/TextMesh Pro/`), PSD import tooling enabled (`com.unity.2d.psdimporter` in `Packages/manifest.json`).
- Design intent (not yet judged from assets): "original dark fantasy with playful characters, exaggerated weapons … stylized combat without graphic gore" (`docs/Project-Spillways-GDD.md`, §3).
- Is the shipped art still placeholder pack content, or has final art direction landed — the planning index still lists "missing final art/music" work (`docs/project-spillways-planning/README.md`, asset candidates row)?

## Audio

Audio playback infrastructure exists and a handful of weapon sound effects ship, but there is no music in the repository and the design leaves music sourcing open.

- Four first-party sound files in `Assets/Audio/`: `Assets/Audio/Knife Attack.ogg`, `Assets/Audio/Knife Attack2.ogg`, `Assets/Audio/gun shot 00.ogg`, `Assets/Audio/Axe_00.ogg`.
- Each weapon data asset carries an `AttackSound` clip slot (`Assets/Scripts/Scriptable Objects/WeaponDataSO.cs`).
- `AudioManager` holds `IsSFXOn`/`IsMusicOn` fed by `SettingsManager` toggles (`Assets/Scripts/Managers/AudioManager.cs`, `Assets/Scripts/Managers/SettingsManager.cs`); the audio module is enabled in `Packages/manifest.json`.
- Design note: "Source recordings are not selected as game music" (`docs/Project-Spillways-GDD.md`, §3).
- Which sources will supply music — `Assets/Audio/` contains no music tracks, and the planning index still lists music as missing final content (`docs/project-spillways-planning/README.md`)?

## Content inventory

Counts below were checked against the tree during this scan; vendor directories (Asset Store, Synty, TextMesh Pro, Course) are called out where they dominate.

- Scenes: 3 game-facing — `Assets/Scenes/_GameScene.unity`, `Assets/Scenes/SampleScene.unity`, `Assets/Scenes/DemoScene.unity` — plus `Assets/Settings/Scenes/URP2DSceneTemplate.unity` and one generated test scene (93 `.unity` files repo-wide, the rest vendor demos).
- Prefabs: 44 under `Assets/Prefabs/` — including 8 enemy prefabs (`Assets/Prefabs/Enemy/`: Enemy, Brute, Elite, Range Enemy, Guardian, Enemy Bullet, Enemy Blood), 4 drop prefabs (`Assets/Prefabs/Drops/`), 8 UI prefabs (`Assets/Prefabs/UI/`), plus Weapons, Particles and Effects groups (2,321 `.prefab` repo-wide, mostly vendor).
- Scriptable data: 9 weapon data assets (`Assets/Resources/Data/Weapons/`), 4 character assets (`Assets/Resources/Data/Characters/`), stat icons and 5 data assets in `Assets/Gameplay/Data/` (PlayerStats, Wave2, Wave3, Arcane Club, Floating Club).
- Code: 82 C# scripts under `Assets/Scripts/`, 31 test scripts under `Assets/Tests/` (EditMode + PlayMode), 958 `.cs` files repo-wide including vendor and generated `.csproj` sources.
- Audio: 4 `.ogg` files (`Assets/Audio/`); vendor sound packs under `Assets/Asset Store/GUI/`.
- Input: 1 action asset (`Assets/Input/InputSystem_Actions.inputactions`).
- Docs: `README.md`, `GLOSSARY.md`, `CHANGELOG.md`, `docs/Project-Spillways-GDD.md` (364 lines), `docs/project-spillways-planning/` (22 resolved decision tickets plus production records), `docs/gameplay-candidates.md`, `docs/wayfinder/` research notes.
- Animations: 24 `.anim` clips and 215 animator controllers, concentrated in `Assets/Animation/` (Weapons, Characters, Effects, Enemies).

## Scope & open questions

What the repo shows it **is**: a single-arena desktop demo on Unity 6 (`6000.7.0f1`), one 10–15-minute run of timed waves, paused shop/dice build phases and a guardian finale, with four roster characters, nine weapon data assets, an endless continuation and a five-tier threat ladder, shipped through TeamCity-gated releases (`README.md`, `Packages/manifest.json`, `docs/Project-Spillways-GDD.md`).

What the repo shows it **is not**: not a full tabletop rules adaptation, no manual aim, dodge or active abilities, no additional arenas, no repair objective or survival meter, no game music yet — all explicitly out of the demo scope (`docs/Project-Spillways-GDD.md`, §1–§4).

Every gap found in this scan, one line each:

- Identity: who the demo is for and what player goals it targets — not derivable from code.
- Story & world: where the drafted opening/victory/defeat copy will live in code, given no text assets exist under `Assets/`.
- Art style: whether shipped art is still placeholder pack content or final direction has landed (planning index still lists missing final art).
- Audio: which sources will supply music — no music tracks exist in `Assets/Audio/`.
- Interface & controls: whether remapping, conflict handling, onboarding and the §8 UI rules are implemented — not visible among `SettingsManager`'s exposed controls in the portion read.

## Technical notes

Engine and tooling: Unity `6000.7.0f1` (`ProjectSettings/ProjectVersion.txt`), URP `17.7.0`, Input System `6.7.0`, Test Framework `1.9.0` (`Packages/manifest.json`); solution `Unity_KawaiiSurvivors.sln` with per-assembly `.csproj` files; save library Sijil (`Tabsil.Sijil`) and the in-house DefinitiveInfinityMedia packages.

Repo structure: `Assets/Scripts/` (game code, 82 files), `Assets/Tests/` (EditMode + PlayMode), `Assets/Resources/Data/` (ScriptableObject data), `Assets/Prefabs/`, `Assets/Scenes/`, `Assets/Gameplay/Data/` (wave configs), `docs/` (approved GDD + planning records), `ProjectSettings/`, `Packages/`, plus vendor content under `Assets/Asset Store/`, `Assets/Synty/` and `Assets/TextMesh Pro/`.

Build and CI: pushes to `main` run `.github/workflows/build.yml` — version-bump dry run, TeamCity build with `RUN_TESTS: true`, long-poll, then tag + changelog push; TeamCity config lives off-repo (`README.md`). Local test runner commands and the exit-code caveat are documented in `README.md` and `docs/` testing strategy.

Mode: standard readable-code scan — not inventory-grade; no `engine-format unreadable` applies. Targeted read: 29 files against the ≈30 soft cap, 0 binary samples of the 10 allowed; no section was starved, so no budget markers appear. Git history was available and used as free structure-pass evidence (`git log --oneline -20`).
