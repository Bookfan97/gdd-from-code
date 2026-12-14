# Project Spillways — Game Design Document

## Identity

Project Spillways is a desktop arena survival game built around automatic combat and a floating weapon arsenal, shipping as a 10–15 minute playable run. Genre: real-time arena survival with roguelite run structure (classes, builds, between-wave shop, dice powerups). Platform: desktop (Windows/macOS via Unity) with a mobile build path (on-screen joystick, haptics). Engine: Unity 6000.7.0f1 (URP 2D).

## Summary

You pick a class, survive eight escalating waves in a ruined courtyard, and fight the guardian boss at the end. Weapons aim and fire themselves — you move, and between waves you spend coins in a shop, merge duplicate weapons into higher tiers, take lasting upgrades, and roll a d6 for a temporary wave powerup. One run lasts 10–15 minutes; winning resets the build and starts the loop again. Source: the repo's own README and `docs/Project-Spillways-GDD.md`.

## Hook

Per the repo's design docs, three things carry the pitch: a **floating arsenal** of automatically attacking weapons (six equipped slots, duplicates merge upward through four tiers), **dice powerups** — choose a stat, roll a d6, keep or reroll once, bonus expires when the wave ends — and a **class fantasy** (Warrior/Rogue/Mage as starting-weapon-plus-passive archetypes) inside an original dark-fantasy setting, the Hollow Court. Weapon names are song-inspired (Seek & Destroy, Thunderstruck, Creeping Death). Is the dice powerup the intended lead in marketing copy, or the floating arsenal?

## Design pillars

The design docs never state pillars explicitly, but the code and scope rules hold three consistently: **movement is the only required input** (all attacks automatic, no manual aim or dodge), **every between-wave minute is a decision** (shop, merge, upgrades, dice — preparation is paused and untimed), and **runs are short and complete** (an 8-wave, 10–15 minute slice with a real ending, not endless mode). Would the team name these differently if written as official pillars?

## Core loop

Eight waves per run. Each wave: survive a 60-second spawn window (waves 1–7), then Cleanup resolves remaining enemies and unsettled drops, then Preparation pauses the game — resolve lasting upgrades, shop, choose and roll a dice powerup, then start the next wave. Wave 8 drops the timer and requires defeating the Guardian and remaining enemies. `Managers/WaveManager.cs` drives the wave timer, guardian phase and cleanup beat (0.75s visible resolution); `Managers/GameManager.cs` owns the state machine (MENU → DICE → GAME) and refuses to start a wave until the dice roll is confirmed. Health carries across waves; a new run resets weapons, tiers, stats, XP, currency and dice bonuses.

## Gameplay systems

- Automatic weapon targeting — each weapon attacks the nearest enemy in range; melee and projectiles commit to direction (`Weapons/Weapon.cs`, `Weapons/RangeWeapon.cs`, `Weapons/MeleeWeapon.cs`)
- Weapon tiers and merging — a duplicate purchase merges into the equipped weapon, inheriting its paid investment, up to Tier 4 (`Managers/WeaponMerger.cs`, `Weapons/WeaponStatsCalculator.cs` — prices scale ×(1 + level/3))
- Stat scaling — weapon stats scale the same way per level; range excluded for melee (`Weapons/WeaponStatsCalculator.cs`, `Scriptable_Objects/WeaponDataSO.cs`)
- Dice powerups — per-wave d6 bonus with one free reroll; gates wave start via the DICE state (`Managers/DiceManager.cs`, enforced in `GameManager.StartGame`)
- XP levels and lasting upgrades — gems grant XP, levels award upgrade choices (`Player/PlayerLevel.cs`, `UI/UpgradeContainer.cs`)
- Between-wave shop — random weapon offers, paid refresh with rising price, one healing purchase per visit (`Shop/ShopManager.cs`, `Shop/ShopItemContainer.cs`)
- Drops and luck — candy (XP) and chests (coins, upgrade choice) with per-wave chest caps and object pooling (`Drops/DropManager.cs`, `Drops/Chest.cs`, `Drops/Candy.cs`)
- Enemy roster — pursuer, brute, ranged, melee-variant and boss types; Guardian singled out for boss rules (`Enemy/Enemy.cs`, `Enemy/MeleeEnemy.cs`, `Enemy/RangeEnemy.cs`, `Enemy/Brute.cs`, `Enemy/Elite.cs`, `Enemy/Guardian.cs`)
- Status effects — burn, slow, knockback with refresh/strongest-wins/boss-resist rules per the design docs (implementation cited for verification in `docs/Project-Spillways-GDD.md` §4)
- Character classes and unlocks — Warrior/Rogue/Mage starting kits, persisted unlock and last-selected state (`Scriptable_Objects/CharacterDataSO.cs`, `UI/CharacterSelectionManager.cs` via `IWantToBeSaved`)

## Progression & economy

Two currencies: coins (shop) and gems (XP), tracked by `Managers/CurrencyManager.cs` and `Player/PlayerLevel.cs`. Per the design docs: chests grant 10 coins plus a lasting-upgrade choice in waves 1–7; weapons sell for 50% of invested coins; refreshes ramp in price within a shop visit and reset next visit; healing restores 25% max health, once per visit. Duplicate-buy merging is the tier path (Tier 1 → 4). Run-end resets all run state; player settings and character unlocks persist (`Tabsil.Sijil` save via `IWantToBeSaved`). Economy values are marked tunable/placeholders in code comments (`Shop/ShopManager.cs` — healing price pending balance ticket).

## Story & world

Setting comes entirely from `docs/Project-Spillways-GDD.md` §3 — no narrative code exists. Arena: the Hollow Court, a ruined fortress courtyard (broken banners, cracked statues, spectral traces). Final boss: the Hollow Warden (mechanical role name: "guardian"). Tone: original dark fantasy, playful characters, stylized combat without gore. Scripted copy: opening "Something stirs beneath the Hollow Court…", victory "The Warden falls. The Court grows quiet—for now.", defeat "The Court claims another challenger." The cause behind the assault is deliberately mysterious; the codename Project Spillways is song-based and independent of the setting.

## Interface & controls

Movement only: WASD/arrows or gamepad left stick on desktop, on-screen joystick on mobile (`Player/PlayerController.cs`, Unity Input System 6.7, `Mobile/MobileJoystick`). Weapons fire automatically — no aim, dodge or ability buttons by design. UI layer: character selection with info panel and unlocks (`UI/CharacterSelectionManager.cs`), inventory and pause inventories (`Managers/InventoryManager.cs`), shop UI with refresh button (`Shop/ShopManagerUI.cs`), wave/preparation HUD (`Managers/WaveManagerUI.cs`), player stats display, currency text, results display (`UI/ResultsDisplay.cs`), settings (`Managers/SettingsManager.cs`), damage numbers (`Effects/DamageText.cs` + DamageNumbersPro), camera shake and haptics (`Effects/CameraShake.cs`, `Effects/HapticFeedback.cs`).

## Art style

Stylized 2D dark fantasy: URP 2D renderer with shader graphs (`Assets/Materials/Shader Graphs`), Synty POLYGON asset packs (`Assets/Synty/PolygonGeneric`, `PolygonParticleFX`), course-origin sprites (`Assets/Course/Kawaii Survivor/Sprites`), palette-driven colour (`Scriptable_Objects/PaletteSO.cs`), ToonyColorsPro, Cartoon FX Reloaded particles, TextMesh Pro UI. The design docs add the target tone: exaggerated weapons, eerie undercurrent, environmental ruin cues (broken banners, abandoned equipment, cracked statues). Actual sprite palettes and fonts were not opened this run.

## Audio

Thin by the scan: 8 audio files outside vendor packs. `Managers/AudioManager.cs` plays sounds; each weapon carries its own `AttackSound` clip (`Scriptable_Objects/WeaponDataSO.cs`). Design docs state source recordings are not used as game music and no soundtrack selection is made yet. Haptics (`Effects/HapticFeedback.cs`, CandyCoded HapticFeedback package) stand in for tactile feedback on mobile.

## Content inventory

- Game scripts: 75 under `Assets/Scripts` (Managers 16, UI 14, Enemy 9, Effects 8, Player 7, Weapons 6, Drops 4, Scriptable Objects 4, Shop 3, Interfaces 2, Extensions 1, Enums 1)
- Scenes: 6 under `Assets/Scenes`, main game scene `_GameScene.unity`
- Prefabs: 44 total — Weapons 13, UI 8, Enemy 6, Drops 4, Particles 1, remainder environment/misc
- Data assets: data-driven via `WeaponDataSO` and `CharacterDataSO` Scriptable Objects (instance counts not collected)
- Animation: 25 animator/animation assets (excluding vendor packs)
- Audio: 8 clips (excluding vendor packs)
- Weapons per design docs: 8 (Sword, Daggers, Wand, Hammer, Spear, Bow, Ember Staff, Frost Orb); enemy roles: 5 ordinary + Guardian boss
- Vendor content: Asset Store packs (Sasquatch Inspector, NaughtyAttributes, LeanTween, vHierarchy/VInspector, DamageNumbersPro, Cartoon FX Reloaded), Synty POLYGON, TextMesh Pro, `Assets/Course/`
- Tests: `Assets/Tests/EditMode` + `Assets/Tests/PlayMode` (wave scheduling, shop economy, combat conversion, boot smoke)
- Docs: `docs/` holds this project's own GDD, planning docs, testing strategy; `GLOSSARY.md` defines the domain language (run, wave, build, preparation, cleanup, floating arsenal)

## Technical notes

Unity 6000.7.0f1, URP 17.7, Input System 6.7, TextMesh Pro, 2D toolchain (animation, aseprite, tilemap, spriteshape). Homegrown packages: `com.definitiveinfinitymedia.*` (buildsystem, common, menus, tools, utilities); git deps: Eflatun.SceneReference, ImprovedTimimers, HapticFeedback; save layer `Tabsil.Sijil`. Repo layout: `Assets/` (Scripts, Prefabs, Scenes, Materials, Settings, art packs, Tests), `Packages/`, `ProjectSettings/`, `docs/`, CI via GitHub Actions → TeamCity (both test suites gate releases; changelog/tag pushed only when green). Reading budget: structure pass plus 14 targeted file reads of a ≈30-file cap — no truncation; `Library/`, `obj/`, `Builds/` and Asset Store vendor sources were skipped by rule. Sections above draw on the repo's own `docs/Project-Spillways-GDD.md` and `GLOSSARY.md` where noted.
