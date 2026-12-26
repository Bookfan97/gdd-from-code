# ActionCombat — Game Design Document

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

ActionCombat is an Unreal Engine 5.6, Blueprint-only project that appears to be an early third-person action prototype derived from Epic's Third Person BP template. The readable configuration establishes a Windows/Linux desktop target and a renamed template origin; almost nothing about intended audience or positioning survives in the readable files.

- Title: **ActionCombat** (`ActionCombat.uproject`; `GameName=ActionCombat` in `Config/DefaultEngine.ini`).
- Engine: Unreal Engine 5.6 (`EngineAssociation` in `ActionCombat.uproject`), Blueprint-only — no `Source/` directory exists in the repository.
- Platforms: Windows (DX12, Shader Model 6) and Linux (Vulkan SM6), desktop hardware class (`Config/DefaultEngine.ini`).
- Origin: renamed from Epic's Third Person BP template — `ProjectName=Third Person BP Game Template` (`Config/DefaultGame.ini`) and `TP_ThirdPersonBP` → `ActionCombat` name redirects (`Config/DefaultEngine.ini`).
- Audience & goals: _Not found in the codebase — not derivable from code._

## Summary

The repository describes almost no game itself: the README is two lines stating the project name and engine. From manifests and configuration, the honest summary is a third-person character prototype on the UE5 template, with added input contexts, prototype-level interactables, and weapon-stance animation sets; the name "ActionCombat" plus rifle/pistol/hit-reaction animation folders suggest a combat direction, but that is inferred, not stated anywhere.

- References: third-person, action, template-derived, Blueprint-only (`ActionCombat.uproject`, `Config/DefaultGame.ini`, `Config/DefaultEngine.ini`).

## Hook

Nothing in the repository states what makes this game different from the template it came from. The README carries no pitch, `docs/` does not exist, and the git history is a single commit ("Initial commit").

_Not found in the codebase — genuinely absent._

## Design pillars

No design values, priorities, or intent statements appear in any readable file — the README, configs, and commit message carry none, and design commentary would live in Blueprint assets the scan cannot read as documents.

_Not found in the codebase — not derivable from code._

## Core loop

The readable configuration fixes the frame of the loop — which map loads, which GameMode runs, which pawn the player controls — and the Blueprint strings show standard third-person locomotion plumbing. What the player is actually trying to achieve minute to minute (objectives, enemies, scoring, fail states) is not visible in any readable file; the candidate symbols live inside Blueprint binaries.

- Startup and default map: `Lvl_ThirdPerson` (`Config/DefaultEngine.ini`, `EditorStartupMap` / `GameDefaultMap`).
- Game mode: `BP_ThirdPersonGameMode`, set as `GlobalDefaultGameMode` (`Config/DefaultEngine.ini`; asset at `Content/ThirdPerson/Blueprints/BP_ThirdPersonGameMode.uasset`).
- Player pawn: `BP_ThirdPersonCharacter` wires `AddMovementInput`, `AddControllerPitchInput`, `AddControllerYawInput` (from binary asset strings) at `Content/ThirdPerson/Blueprints/BP_ThirdPersonCharacter.uasset`.
- What is the moment-to-moment objective of a session — enemies to defeat, a space to traverse, or something else? Nothing readable answers this.

## Gameplay systems

The system surface that survives in readable form is input plus prototype interactables: Enhanced Input with two mapping contexts and four actions, a player controller that installs a mapping context, three level-prototyping interactable Blueprints, and a weapon-stance animation set whose folder names (Rifle, Pistol, HitReact, Attack, Death) imply combat mechanics whose rules live only in binary assets.

- Enhanced Input installed as the player input class: `DefaultPlayerInputClass=/Script/EnhancedInput.EnhancedPlayerInput` (`Config/DefaultInput.ini`).
- Input actions: `IA_Move` (Axis2D), `IA_Jump` (Boolean, pressed/released triggers), `IA_Look`, `IA_MouseLook` under `Content/Input/Actions/` (value types from binary asset strings).
- Mapping contexts: `IMC_Default` binds SpaceBar and `Gamepad_FaceButton_Bottom` among others (from binary asset strings) at `Content/Input/IMC_Default.uasset`; `IMC_MouseLook` at `Content/Input/IMC_MouseLook.uasset`.
- Player controller: `BP_ThirdPersonPlayerController` calls `AddMappingContext` and `AddToPlayerScreen` (from binary asset strings) at `Content/ThirdPerson/Blueprints/BP_ThirdPersonPlayerController.uasset`.
- Level interactables: `BP_DoorFrame` (`Content/LevelPrototyping/Interactable/Door/BP_DoorFrame.uasset`), `BP_JumpPad` with Niagara effect `NS_JumpPad` (`Content/LevelPrototyping/Interactable/JumpPad/`), `BP_WobbleTarget` with physics-constraint strings `AngularDrive`, `AngularDamping`, `bEnablePositionDrive` (from binary asset strings) at `Content/LevelPrototyping/Interactable/Target/BP_WobbleTarget.uasset`.
- Animation sets for Rifle, Pistol, Unarmed, and Death stances — including `Attack` and `HitReact` folders (from binary asset strings) — under `Content/Characters/Mannequins/Anims/`.
- The `GameplayStateTree` plugin is enabled (`ActionCombat.uproject`), suggesting state-tree-driven character or enemy logic, though no readable file confirms what it drives.
- What are the actual combat rules — damage, health, hit resolution, enemy behavior? They are readable only inside Blueprint binaries the scan cannot open as documents.

## Progression & economy

There is no readable progression or economy of any kind: no save-game assets, no currency, XP, unlock, or level-progress files, and no economy settings in configuration. In a Blueprint-only repository any progression logic, if it exists at all, would live inside binary Blueprints — the section's content is owned entirely by binaries the scan cannot read.

_Not found in the codebase — engine-format unreadable._

## Story & world

The world as readable is one level plus prototype geometry: a single map, external-actor partitions for it, and level-prototyping asset folders (Door, JumpPad, Target). No dialogue, narrative, or text-content assets exist anywhere in the tree — the repository carries no readable story content beyond the level's structure.

- One map: `Content/ThirdPerson/Lvl_ThirdPerson.umap` (sole `.umap` in the repository).
- Level interactable kits: `Content/LevelPrototyping/Interactable/` (Door, JumpPad, Target).
- Prototype blockout meshes and grid materials: `Content/LevelPrototyping/Meshes/`, `Content/LevelPrototyping/Materials/`.
- Is there any intended narrative or setting at all? No dialogue, story, or text-named asset exists in `Content/`.

## Interface & controls

Input and control configuration is the most readable system in the repository: axis/dead-zone/sensitivity tables, mouse capture behavior, and an Enhanced Input setup with keyboard, gamepad, and dormant touch UI assets. No menus, HUD widgets, or settings screens appear anywhere in the asset tree.

- Axis and sensitivity configuration, including mouse sensitivity `0.07` and gamepad dead zone `0.25` (`Config/DefaultInput.ini`).
- Mouse capture: `DefaultViewportMouseCaptureMode=CapturePermanently_IncludingInitialMouseDown`, `DefaultViewportMouseLockMode=LockOnCapture` (`Config/DefaultInput.ini`).
- Touch UI assets present but inactive: `UI_TouchSimple`, `UI_Thumbstick`, `BPI_TouchInterface` under `Content/Input/Touch/`; `DefaultTouchInterface=None` and `bAlwaysShowTouchInterface=False` (`Config/DefaultInput.ini`).
- Player controller adds the mapping context and touch UI to the screen (`Content/ThirdPerson/Blueprints/BP_ThirdPersonPlayerController.uasset`, from binary asset strings).
- Are there any menus, HUD, pause, or settings screens? No menu-, HUD-, settings-, or widget-named asset exists in `Content/`.

## Art style

What is visible reads as graybox/prototype: checkerboard grid textures and flat/grid prototype materials, default UE mannequin meshes with Manny/Quinn textures, and FBX blockout primitives. Art direction beyond "UE5 third-person template prototype" is a human judgement and is not stated anywhere in the repo — it should not be inferred further from file names.

- Prototype grid materials: `M_PrototypeGrid`, `MI_PrototypeGrid_Gray`, `M_FlatCol` under `Content/LevelPrototyping/Materials/`.
- Checker texture: `Content/LevelPrototyping/Textures/T_GridChecker_A.uasset`.
- Default mannequin presentation: `Content/Characters/Mannequins/` (Meshes, Materials, Textures, Rigs, Anims).
- Is the prototype-grid look a placeholder or the intended visual style? The code does not say.

## Audio

The repository contains no audio at all — zero `.wav`, `.mp3`, `.ogg`, or audio-named assets anywhere under `Content/`, and no audio playback code (Blueprint-only). Configuration carries only engine-default audio settings (48 kHz sample rate, no spatialization/reverb/occlusion plugins configured in `Config/DefaultEngine.ini`).

_Not found in the codebase — genuinely absent._

## Content inventory

The repository is small and asset-dominated: 252 files outside `.git`, more than 90 percent of them Unreal binary assets (234 `.uasset`), all hanging off a single level's content tree. Every count below was verified against the tree before writing.

- Total repository files (excluding `.git`): **252** — 234 `.uasset`, 10 `.fbx`, 5 `.ini`, 1 `.uproject`, 1 `.umap`, 1 `.md`.
- Top-level content directories: `Content/Characters/`, `Content/Input/`, `Content/LevelPrototyping/`, `Content/ThirdPerson/`, `Content/__ExternalActors__/`, `Content/__ExternalObjects__/`.
- Levels/maps: **1** — `Content/ThirdPerson/Lvl_ThirdPerson.umap` (plus **67** external-actor/object partition assets under `Content/__ExternalActors__/` and `Content/__ExternalObjects__/`).
- Blueprints (`BP_*`): **6** — 3 gameplay (`Content/ThirdPerson/Blueprints/`: GameMode, Character, PlayerController) and 3 interactables (`Content/LevelPrototyping/Interactable/`: Door, JumpPad, WobbleTarget).
- Input assets: **9** — 4 actions (`Content/Input/Actions/`), 2 mapping contexts (`Content/Input/IMC_Default.uasset`, `Content/Input/IMC_MouseLook.uasset`), 3 touch assets (`Content/Input/Touch/`).
- Animation assets: **102** across 4 stance sets — Rifle, Unarmed, Pistol, Death under `Content/Characters/Mannequins/Anims/`.
- Material assets in `*Materials*` directories: **15** (e.g. `Content/LevelPrototyping/Materials/M_PrototypeGrid.uasset`); textured by **15** texture assets in `*Textures*` directories (e.g. `Content/LevelPrototyping/Textures/T_GridChecker_A.uasset`).
- Meshes: **13** `.uasset` in `*Meshes*` directories plus **10** FBX sources (e.g. `Content/LevelPrototyping/Interactable/Door/Assets/Meshes/SM_Door.fbx`).
- Skeleton rigs: **4** under `Content/Characters/Mannequins/Rigs/`.
- Configuration files: **5** `.ini` under `Config/`.
- Audio assets: **0**. Docs files: **1** (`README.md`, two lines).

## Scope & open questions

What this repository is: an Unreal Engine 5.6 Blueprint-only desktop (Windows/Linux) third-person prototype renamed from Epic's Third Person BP template, with one level, Enhanced Input, three prototype interactables, weapon-stance animations, and a single-commit history. What it is not, visibly: there is no C++ source, no docs, no audio, no menus, and no readable design documentation — the intended design lives either in human heads or inside binary Blueprint assets.

Every gap found during the scan, with its cause:

- Identity: audience and goals are not derivable from code — not derivable from code.
- Hook: no differentiator stated in README, docs, or history — genuinely absent.
- Design pillars: no stated design values in any readable file; intent is human knowledge — not derivable from code.
- Core loop: what is the session objective beyond locomotion? (prose question — unreadable Blueprint logic)
- Gameplay systems: what are the combat rules — damage, health, hit resolution, enemy behavior? (prose question — Blueprint binaries only)
- Progression & economy: any progression logic would live only in unreadable Blueprint assets — engine-format unreadable.
- Story & world: is there any intended narrative? No dialogue/story asset exists in the tree. (prose question)
- Interface & controls: are there menus, HUD, or settings screens? No such asset exists in the tree. (prose question)
- Art style: is the prototype-grid look a placeholder or the intended style? Human judgement. (prose question)
- Audio: no audio file or audio-named asset exists anywhere in the repository — genuinely absent.

## Technical notes

Build and scan metadata: the project runs on Unreal Engine 5.6 from a single `.uproject` plus five `Config/*.ini` files with no C++ module, and the scan was run in inventory-grade mode against a one-commit repository, well inside budget.

- Engine: Unreal Engine 5.6 (`EngineAssociation` in `ActionCombat.uproject`); built from the `.uproject` plus `Config/*.ini` — no `Source/` directory, no C++ (Blueprint-only).
- Enabled plugins: `ModelingToolsEditorMode` (editor-only) and `GameplayStateTree` (`ActionCombat.uproject`).
- Repo structure map: `README.md`, `ActionCombat.uproject`, `.gitignore`, `Config/` (5 ini), `Content/` (245 files: Characters, Input, LevelPrototyping, ThirdPerson, `__ExternalActors__`, `__ExternalObjects__`).
- **Inventory-grade mode:** every gameplay asset is a binary Unreal format; the scan read configs, manifests, README, file names, and a bounded sweep of **10** binary files via `strings` (cap is 10, reached exactly) — bullets drawn from those samples are tagged *(from binary asset strings)*.
- Targeted read used **8** text files (README, `.uproject`, `.gitignore`, 5 `.ini`) — well under the ≈30-file cap; no section was budget-starved. Git history (single commit) was adjacent free evidence.
