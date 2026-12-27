# Project Spillways (Unity_KawaiiSurvivors)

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

Project Spillways is a Unity arena survival game with automatic combat, built as a desktop-first demo, and the engine, product name and version below are read straight from the project files.

- **Title:** Project Spillways (repository `Unity_KawaiiSurvivors`; Unity product name `Kawaii Survivors` in `ProjectSettings/ProjectSettings.asset`).
- **Guiding sentence (synthesised from `README.md`):** one 10–15 minute run in which you pick a class, survive escalating waves, shop between waves and defeat the guardian.
- **Genre (inferred from the README description and the code):** arena survival with automatic weapons and a wave-and-shop loop.
- **Engine and version:** Unity `6000.7.0f1` (`ProjectSettings/ProjectVersion.txt`).
- **Company and build version:** Definitive Infinity Media, `bundleVersion` 0.3.4 (`ProjectSettings/ProjectSettings.asset`).
- **Platforms (inferred):** desktop keyboard and gamepad plus an on-screen joystick for mobile, per `README.md` and `Assets/Scripts/Player/PlayerController.cs`. The design document targets a Windows demo with packaged macOS validation.
- **Audience & goals:** *Not found in the codebase — not derivable from code.*

## Summary

`README.md` describes a desktop arena survival game built around automatic combat and a floating weapon arsenal, and the code backs that with a wave scheduler, a between-wave shop and a dice-based stat powerup.

In one run the player picks a class, moves with the keyboard, gamepad or joystick while up to six weapons attack on their own, spends coins in a shop between waves, rolls a wave die for temporary stat bonuses, and wins by defeating the guardian after the final wave. The design document at `docs/Project-Spillways-GDD.md` calls the current build a demo baseline (Revision 3.3) and says its numbers are playtest baselines, not proven balance.

- **References:** engine `Unity 6000.7.0f1`; render pipeline Universal Render Pipeline `17.7.0` and Input System `6.7.0` (`Packages/manifest.json`); product `Kawaii Survivors`; company Definitive Infinity Media.

## Hook

The repository never states a hook in one line, but its design document frames the draw as movement-only survival with a visible six-slot floating arsenal and paused build decisions, and the code's most distinctive system is the craftable wave die.

- The design document says movement-based survival, a visible six-slot floating arsenal and paused build decisions "form the core experience" (`docs/Project-Spillways-GDD.md`, section 1).
- Level-up choices can be crafted onto a wave die as stat faces, up to four (`WaveDie.MaxFaces = 4` in `Assets/Scripts/Managers/WaveDie.cs`), and weapons evolve when a matching face exists (`Assets/Scripts/EvolutionRecipes.cs`).
- Inferred, not stated by the repo: the dice-face crafting and evolution recipes are likely the differentiating idea, because the git history since ticket 02 (`8ccfe60b`) adds them as a deliberate series of features.

## Design pillars

The repository lists no design pillars. Its design document names core-experience elements (see Hook) but never labels them as pillars or ranks them, so none are stated here.

*Not found in the codebase — not derivable from code.*

## Core loop

A run moves through a state machine of nine states: class and difficulty selection, a dice step, a timed combat wave, a short cleanup beat, an optional upgrade screen, a shop, and a repeat until the guardian falls or the survivor dies.

- **States:** `MENU`, `WEAPONSELECTION`, `DICE`, `GAME`, `CLEANUP`, `WAVETRANSITION`, `SHOP`, `GAMEOVER`, `STAGECOMPLETE` (`Assets/Scripts/Enums.cs`, driven by `Assets/Scripts/Managers/GameManager.cs`).
- **Minute to minute:** during `GAME` the player only moves (`PlayerController.GetMoveInput`); weapons target the nearest enemy in range (`Weapon.GetClosestEnemy` using `Physics.OverlapSphere`); defeated enemies drop XP candy, coins and occasional chests (`Assets/Scripts/Drops/DropManager.cs`).
- **Wave timer:** `WaveManager` spawns from per-wave segments whose start and end are percentages of `waveDuration`, which is 60 seconds in `Assets/Scenes/DemoScene.unity` and 15 seconds in `Assets/Scenes/SampleScene.unity`. `DemoScene` holds 8 waves; two wave entries carry an elite scheduled at 50 percent (`eliteAt: 50`).
- **Between waves:** `CLEANUP` lasts 0.75 seconds (`cleanupDuration`), settles ground drops, then `GameManager.WaveCompletedCallback` goes to `WAVETRANSITION` if the player levelled up or collected a chest, otherwise straight to `SHOP`. Starting the next wave goes through `DICE` first unless the dice step is already resolved (`GameManager.StartGame`).
- **Finale:** the guardian prefab is instantiated when the final wave starts, the spawn schedule keeps running, and victory fires once no `Enemy.Enemy` children remain (`WaveManager.CheckGuardianVictory`).
- **After victory:** `Endless.ContinueFromVictory` restarts the wave list with no boss and enemy health growing by 15 percent per extra wave (`MultiplierFor = 1 + 0.15 × wave`).
- **Interruptions:** losing application focus during `GAME` or `CLEANUP` auto-pauses (`GameManager.OnApplicationFocus`); the frame rate target is 60 (`Application.targetFrameRate`).

## Gameplay systems

Gameplay is built from about a dozen cooperating systems under `Assets/Scripts/`: wave scheduling, a stat stack, automatic weapons, a dice powerup, a slot-grammar shop, drops, set bonuses, evolutions, and three difficulty and replay layers (Ward Threat, Endless, class trials).

- **Wave scheduling** (`Assets/Scripts/Managers/WaveManager.cs`): data-driven `Wave` and `WaveSegment` structs; spawn positions are 6 to 10 units from the player, clamped to x ±18 and z ±8.
- **Stat stack** (`Assets/Scripts/Managers/PlayerStatsManager.cs`): a character's base stats plus four additive layers (lasting upgrades, object stats, set bonuses, wave bonuses) summed in `GetStatValue`, over the 12 stats in `Assets/Scripts/Enums.cs` (attack, attack speed, critical chance and percent, move speed, max health, range, health recovery, armor, luck, dodge, lifesteal).
- **Automatic weapons** (`Assets/Scripts/Weapons/Weapon.cs`, `Assets/Scripts/Weapons/MeleeWeapon.cs`, `Assets/Scripts/Weapons/RangeWeapon.cs`, `Assets/Scripts/Weapons/Bullet.cs`): critical hits multiply damage by `criticalPercent`; weapon stats and prices scale by `×(1 + level/3)` in `WeaponStatsCalculator`.
- **Status effects:** burn lasts 3 seconds, ticks each second, refreshes without stacking and keeps the stronger value (`Enemy.ApplyBurn`); slow is applied from `Assets/Scripts/Weapons/Bullet.cs` through `EnemyMovement.ApplySlow`; melee knockback goes through `Enemy.ApplyKnockback` and is ignored while an enemy is still spawning.
- **Wave die and fate** (`Assets/Scripts/Managers/WaveDie.cs`, `Assets/Scripts/Managers/DiceManager.cs`): each face rolls `Random.Range(1, 7)`; luck is excluded from faces; one free reroll per wave, then paid rerolls cost 1, 2, 3 fate (`RerollCost`), and a wave ended without using the free reroll earns 1 fate.
- **Shop slot grammar** (`Assets/Scripts/Shop/ShopManager.cs`): four weapon offers per visit, slot 0 a guaranteed one-tier upgrade of an owned weapon, slots 1 and 2 weighted 2:1 toward the owned majority family (`BiasedWeight = 2`), one healing offer (30 coins, heals 25 percent) per visit, and a paid refresh priced `refreshPrice × (refreshCount + 1)`, with `refreshPrice: 100` in `Assets/Scenes/DemoScene.unity`.
- **Drops** (`Assets/Scripts/Drops/DropManager.cs`): XP of 1 for pursuers, 2 for ranged enemies and brutes, 10 for elites; the first 20 ordinary kills of each wave give 1 coin each; elites always drop a chest; the guardian drops nothing. Ordinary chest chance is the serialized `chestDropChance` (1 in `Assets/Scenes/DemoScene.unity`).
- **Set bonuses** (`Assets/Scripts/SetBonuses.cs`): melee counts give armor +1, +3, +6 and ranged counts give attack speed +4, +12, +24 at 2, 4, 6 weapons by default.
- **Class lens** (`Assets/Scripts/ClassLens.cs`): `Dave` and `Pop` favor melee, `Smirk` favors ranged; the favored family reaches set thresholds at 1, 3, 5; `Snark` is the rule-breaker with 5 weapon slots and thresholds 1, 2, 3.
- **Weapon evolution** (`Assets/Scripts/EvolutionRecipes.cs`, `AttackPattern` in `Assets/Scripts/Weapons/Weapon.cs`): six weapon-to-catalyst-stat recipes; Tier 4 plus a crafted catalyst face switches melee weapons to a surround swing or ranged weapons to piercing shots.
- **Ward Threat** (`Assets/Scripts/WardThreat.cs`): tiers 0 to 5, enemy health ×(1 + 0.25 × tier), best time per tier and the next unlock saved on a win.
- **Class trials** (`Assets/Scripts/ClassTrials.cs`): a guardian win is recorded per class, with a badge at 3 wins (`BadgeThreshold`).
- **Player defence** (`Assets/Scripts/Player/PlayerHealth.cs`): a 0.5 second damage-immunity window (`ImmunityDuration`) and a dodge check (`ShouldDodge`).
- **Enemy roster in code** (`Assets/Scripts/Enemy/`): melee, ranged, `Brute`, `Elite` and `Guardian`; enemy health is scaled by Ward Threat and Endless except for the guardian (`Enemy.Start`).
- Are the design document's charger and support enemy roles planned for implementation, given that `Assets/Scripts/Enemy/` holds only melee, ranged, brute, elite and guardian classes?
- Is the Guardian's sweep-and-fan attack pattern from the design document implemented somewhere else, since `Assets/Scripts/Enemy/Guardian.cs` is a ten-line `MeleeEnemy` subclass and no sweep or fan code was found?

## Progression & economy

Within a run, progression is coins, XP levels, weapon tiers and wave-die faces; across runs, only difficulty unlocks, class win counts, the endless depth record and audio settings are saved.

- **Currency:** one integer coin balance (`Assets/Scripts/Managers/CurrencyManager.cs`); weapon purchase price is `PurchasePrice × (1 + level/3)` truncated to an integer (`WeaponStatsCalculator.GetPurchasePrice`).
- **Weapon prices in data:** Hammer costs 15, Ember Staff and Frost Orb 20, DeBoink, LeStab, MrSwingy and Ouchie 90, Cotton Candy Gun and LePew 120 (`Assets/Resources/Data/Weapons/*.asset`).
- **Weapon tiers:** a weapon's `Level` runs 0 to 3, so Tier 4 is level 3; the shop only offers owned weapons as one-tier upgrades below that (`ShopManager.DrawWeapon`).
- **Character stats in data:** four character assets in `Assets/Resources/Data/Characters/` (`Dave`, `Pop`, `Smirk`, `Snark`); for example `Dave` has armor 5, move speed 5 and lifesteal 1, and `Smirk` has attack 10 and range 10.
- **Character prices:** the assets store purchase prices (`Pop` 300, `Snark` 600, `Smirk` 1000) and `Assets/Scripts/UI/CharacterInfoPanel.cs` displays them, but a comment in `Assets/Scripts/UI/CharacterSelectionManager.cs` says the purchase locks are dormant and all characters are unlocked, except that `Snark` stays locked until every other character has a trial win.
- **Saved data:** seven scripts call the `Sijil` save library (`Assets/Scripts/WardThreat.cs`, `Assets/Scripts/ClassTrials.cs`, `Assets/Scripts/Endless.cs`, `Assets/Scripts/Managers/SettingsManager.cs`, `Assets/Scripts/Managers/WaveManager.cs`, `Assets/Scripts/Managers/GameManager.cs`, `Assets/Scripts/UI/CharacterSelectionManager.cs`); keys found include `wardThreat.unlocked`, `wardThreat.best.<tier>`, `endless.best`, `trials.wins.<class>`, `trials.threat.<class>`, `sfx` and `music`. No `PlayerPrefs` call exists under `Assets/Scripts`.
- **Upgrade choices:** the design document describes skip, banish and craft-onto-die choices after waves 1 to 7, and the PlayMode suite has `Assets/Tests/PlayMode/SkipBanishTest.cs` and `Assets/Tests/PlayMode/DiceFaceCraftingTest.cs` for them.
- Does the d6 tuning table in `docs/Project-Spillways-GDD.md` (damage bonuses of +5 to +30 percent for rolls 1 to 6) match `DiceManager.MappedValue`, which applies the raw roll of 1 to 6 as the bonus?

## Story & world

The setting, tone and in-game copy live only in the design document: a ruined fortress called the Hollow Court with a final boss called the Hollow Warden, with no narrative systems in the code.

- **Setting:** the arena is the Hollow Court, a ruined fortress courtyard, and the final boss is the Hollow Warden (`docs/Project-Spillways-GDD.md`, section 3).
- **Tone:** original dark fantasy with playful characters and exaggerated weapons, no graphic gore (same section).
- **Copy written in the document:** an opening line, a victory line and a defeat line, quoted in section 3 of the document.
- **Weapon naming:** the document says several weapon names reference rock and metal songs, while the weapon assets use different names (`Ouchie`, `LeStab`, `MrSwingy`, `LePew`, `DeBoink`, `Cotton Candy Gun`), so the document's naming has probably not reached the data yet.
- **Code evidence:** a search of `Assets/Scripts` and `Assets/Scenes` finds no "Hollow" string and no dialogue code, so the narrative is not yet in the game files.

## Interface & controls

Controls are movement only: keyboard, gamepad stick or an on-screen joystick, polled directly in code, with a panel-per-state interface driven by the game state machine.

- **Movement input:** WASD and arrow keys, gamepad left stick, and a mobile joystick, combined in `Assets/Scripts/Player/PlayerController.cs` using `Keyboard.current` and `Gamepad.current`; the joystick comes from `Assets/Course/Mobile Joystick/Scripts/MobileJoystick.cs`.
- **Input actions asset:** `Assets/Input/InputSystem_Actions.inputactions` holds Unity's default action template (Move, Look, Attack, Interact, Crouch, Jump, Previous, Next, Sprint), and no script references its generated class `InputSystem_Actions`.
- **State panels:** `Assets/Scripts/Managers/UIManager.cs` shows one panel per game state (menu, weapon selection, game, game over, stage complete, wave transition, shop, dice) plus pause, restart confirmation, character selection and settings panels.
- **Ward Threat selector:** built at runtime by `UIManager.EnsureWardThreatSelector` on the weapon selection panel.
- **Settings:** sound-effect and music on/off buttons, credits, a help email button and a privacy policy button that opens `https://www.tabsil.com` (`Assets/Scripts/Managers/SettingsManager.cs`), which likely comes from the course template this project grew out of.
- **Dice screen:** shows each face's stat name and value and a reroll label of the form `Reroll · free · N fate` (`DiceManager.UpdateVisuals`).

## Art style

The art is 2D sprites rendered in Unity's Universal Render Pipeline, with 3D Synty packs also imported, and what the files can say about the intended look is limited to their folders and counts.

- **Sprites:** 79 PNG files under `Assets/Sprites/` (Characters 4, Enemies 5, Objects 5, Terrain 13, UI 41, Weapons 9, and 2 at the root).
- **3D and VFX packs:** `Assets/Synty/PolygonGeneric` and `Assets/Synty/PolygonParticleFX`; the planning folder holds `docs/project-spillways-planning/synty-render-spec.md` and `docs/project-spillways-planning/synty-sprite-plan.md`, suggesting (from the file names only) that 3D assets are rendered into sprites.
- **Rendering:** `com.unity.render-pipelines.universal` 17.7.0; a shared colour palette asset at `Assets/Data/Level Palette.asset`; the root project list shows Toony Colors Pro and DamageNumbersPro as imported assets.
- **Art direction:** *Not found in the codebase — not derivable from code.*

## Audio

Audio is a small set of weapon sound effects with an on/off setting, and there is no music anywhere in the project.

- **Sound effects:** four Ogg files in `Assets/Audio/` (`Assets/Audio/Axe_00.ogg`, `Assets/Audio/Knife Attack.ogg`, `Assets/Audio/Knife Attack2.ogg`, `Assets/Audio/gun shot 00.ogg`), duplicated in `Assets/Course/Kawaii Survivor/Audio/`, plus five third-party UI and demo `.wav` files under `Assets/Asset Store/`.
- **Playback:** each weapon asset carries an `AttackSound`; `Weapon.PlayAttackSound` randomises pitch between 0.95 and 1.05 and only plays when `AudioManager.IsSFXOn` is true.
- **Settings:** sound and music toggles are saved through `SettingsManager`; `AudioManager.IsMusicOn` is set but nothing reads it.
- **Music:** *Not found in the codebase — genuinely absent.*

## Content inventory

The project holds three scenes, about 53 gameplay prefabs, 9 weapon data assets, 4 characters, 82 scripts and 31 test files, with counts taken from the file tree.

- **Scenes:** `Assets/Scenes/DemoScene.unity` (8 waves of 60 seconds), `Assets/Scenes/SampleScene.unity` (2 waves of 15 seconds) and `Assets/Scenes/_GameScene.unity` (3 waves of 10 seconds); `ProjectSettings/EditorBuildSettings.asset` enables DemoScene then SampleScene.
- **Prefabs:** 44 under `Assets/Prefabs/` (including 6 in `Assets/Prefabs/Enemy/` and 13 in `Assets/Prefabs/Weapons/`) and 9 under `Assets/Gameplay/Prefabs/`.
- **Data assets:** 9 weapons in `Assets/Resources/Data/Weapons/`, 4 characters in `Assets/Resources/Data/Characters/`, a stat icon table at `Assets/Resources/Data/Stat Icons.asset`.
- **Scripts:** 82 `.cs` files under `Assets/Scripts/` (the README says about 74, which is out of date).
- **Tests:** 12 EditMode files and 19 PlayMode files (including the helper `Assets/Tests/PlayMode/TestWait.cs`) under `Assets/Tests/`.
- **Animation:** 7 `.anim` clips and 4 `.controller` files under `Assets/Animation/`.
- **Docs:** 6 Markdown files in `docs/`, a `docs/project-spillways-planning/` folder and `docs/wayfinder/`, plus root `README.md`, `GLOSSARY.md` and `CHANGELOG.md`.

## Scope & open questions

The repo shows a single-player, one-arena, eight-wave survival game for desktop with mobile-joystick input, and the list below states what it is, what it lacks, and every gap found in the other sections.

- **Is:** a single-player run of 8 waves ending in a guardian fight, with three base classes plus an unlockable rule-breaker, nine weapons, a dice powerup, shop, set bonuses, evolutions, Ward Threat tiers 0 to 5, and Endless mode (see Gameplay systems).
- **Is not (as of this scan):** a game with music, in-game narrative text, or the design document's charger and support enemies; none of these were found in code or scenes.
- **Platforms visible in the repo:** Unity editor builds with keyboard, gamepad and mobile joystick input; the design document names Windows with packaged macOS validation as the demo target.
- **Gap aggregation (every marker and open question from the other sections):**
- Identity: not derivable from code.
- Design pillars: not derivable from code.
- Gameplay systems: Are the design document's charger and support enemy roles planned for implementation, given that `Assets/Scripts/Enemy/` holds only melee, ranged, brute, elite and guardian classes?
- Gameplay systems: Is the Guardian's sweep-and-fan attack pattern from the design document implemented somewhere else, since `Assets/Scripts/Enemy/Guardian.cs` is a ten-line `MeleeEnemy` subclass and no sweep or fan code was found?
- Progression & economy: Does the d6 tuning table in `docs/Project-Spillways-GDD.md` (damage bonuses of +5 to +30 percent for rolls 1 to 6) match `DiceManager.MappedValue`, which applies the raw roll of 1 to 6 as the bonus?
- Art style: not derivable from code.
- Audio: genuinely absent.

## Technical notes

A Unity 6000.7 project with a test-gated release pipeline and an assembly definition for the game code, scanned without hitting the file budget.

- **Engine:** Unity `6000.7.0f1`; packages include Universal Render Pipeline 17.7.0, Input System 6.7.0 and the 2D feature set (`Packages/manifest.json`).
- **Assemblies:** `Assets/Scripts/Spillways.Runtime.asmdef`, `Assets/Tests/EditMode/Spillways.Tests.EditMode.asmdef` and `Assets/Tests/PlayMode/Spillways.Tests.PlayMode.asmdef`.
- **Third-party code visible in the project:** LeanTween, NaughtyAttributes, Tabsil's `Sijil` save library, DamageNumbersPro and Toony Colors Pro (root `*.csproj` files and `using` lines).
- **Release flow (from `README.md`):** pushes to `main` run `.github/workflows/build.yml`, which waits on a TeamCity build that runs both test suites before tagging.
- **Repository map:** `Assets/` (game), `ProjectSettings/`, `Packages/`, `docs/` (design, planning, testing), `reports/`, `research/`, `wayfinder/`.
- **Scan mode:** standard, not inventory-grade; git history was available (`git log` shows the recent run of feature tickets 02 to 13).
- **Scan budget:** 26 distinct files were opened for document evidence in the targeted read, below the soft cap of about 30, so no section was starved; no binary samples were taken.
