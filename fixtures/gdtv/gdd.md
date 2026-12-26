# GDTV-Roguelike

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

A 3D Godot starter project named **GDTV-Roguelike**: the manifest sets `config/name="GDTV-Roguelike"` and `config/features=PackedStringArray("4.6", "Forward Plus")` in `project.godot`, and the repository folder and README heading call it *Godot Roguelite*. Genre reads as a 3D hack-and-slash roguelite — inferred from the README's GitLab remote path `godot-roguelite-hack-n-slash` and the manifest name, not stated anywhere as a design decision. Platform is desktop 3D: the only platform-specific setting is `rendering_device/driver.windows="d3d12"` in `project.godot`; no other platform is configured.

- Audience & goals: who is the finished game meant for? GameDevTV branding appears throughout (`README.md` remote URL, `Assets/GDTV_icon.png`, the `KayKit_GameDevTV_*` packs), suggesting a course starter, but no goal or audience statement exists in code.

## Summary

The README carries no game description — it is stock GitLab template text from line 3 onward (`README.md`) — so this summary is synthesised from the manifest and scene files. GDTV-Roguelike is a skeletal 3D action game: a `CharacterBody3D` player with a capsule mesh and follow camera (`Player/player.tscn`), a generic finite-state-machine framework with no concrete states yet (`StateMachine/StateMachine.gd`, `StateMachine/State.gd`), one GridMap-built level template (`Levels/LevelTemplate.tscn`), five visual shaders and fourteen sound clips that nothing in the code plays yet. It is a starting skeleton, not a playable game: `project.godot` configures no `run/main_scene` and no autoloads.

- References: factual tags from code and manifests only — Godot 4.6, Forward Plus, 3D, Jolt Physics, roguelite, hack-n-slash (`project.godot`; README remote path `godot-roguelite-hack-n-slash`). No "clone X" comparisons.

## Hook

Almost nothing here differentiates the project, and the scan found only naming evidence: the README's remote path `godot-roguelite-hack-n-slash` (`README.md`) and the manifest name `GDTV-Roguelike` (`project.godot`) place it in the roguelite hack-n-slash genre. The README itself contains no pitch, and commit history was unavailable (the directory is not a git working tree), so no design intent could be recovered from history.

What is the hook beyond the genre words in the repo's own name — what makes this roguelite different from any other?

## Design pillars

The README is unedited GitLab boilerplate with no design content (`README.md`), and the three first-party scripts carry only API doc-comments describing how the state machine works, not why (`StateMachine/State.gd`, `StateMachine/StateMachine.gd`). No pillar, value statement, or design priority exists anywhere the scan looked.

_Not found in the codebase — not derivable from code._

## Core loop

No runnable loop exists yet: `project.godot` sets no `application/run/main_scene` and no autoloads, so the project as shipped has no entry point. What exists is the skeleton of a tick loop — the state machine forwards engine callbacks to whichever state is active (`StateMachine.gd`: `_unhandled_input` → `state.handle_input`, `_physics_process` → `state.physics_update`, and state transitions run `exit` → swap → `enter` on the `finished` signal from `State.gd`). The player scene supplies the body and camera those states would drive (`Player/player.tscn`), and the input map supplies movement intent (`project.godot` `[input]`). No concrete `State` subclass exists, so what the player actually does minute-to-minute cannot be read from the code.

Which scene runs, and what are the concrete states — what does the player do minute-to-minute?

## Gameplay systems

The mechanical surface is small and almost entirely framework: one state machine, one animation hook, a player body, an input map, and engine physics. Each finding below is cited at its path.

- Finite state machine framework: `StateMachine/StateMachine.gd` exports `initial_state`, connects every child `State`'s `finished(next_state_path, data)` signal, and drives the active state from `_physics_process`; missing transition targets log `printerr` and no-op.
- Virtual state base class: `StateMachine/State.gd` (`class_name State`) defines the `handle_input` / `update` / `physics_update` / `enter` / `exit` contract as empty virtual methods.
- Player body: `CharacterBody3D` with `CapsuleShape3D` collision and a `MeshInstance3D` capsule (`Player/player.tscn`).
- Follow camera: `CameraRoot` node with a `Camera3D` at `fov = 65.0`, offset `(0, 0, 10)` from a rotated root (`Player/player.tscn`).
- Input actions: `move_forward`/`move_back`/`move_left`/`move_right` bound to physical keys W/A/S/D (keycodes 87/83/65/68) and `click` bound to mouse button 1, all with `deadzone = 0.2` (`project.godot`, `[input]`).
- Physics: 3D physics engine set to `Jolt Physics` (`project.godot`, `[physics]`).
- Weapon visual hook: `weapon_bone.gd` (a `BoneAttachment3D` under the vendored KayKit mannequin) toggles `MeshInstance3D.visible` from an exported `attacking` flag in `_process` — the only attack-adjacent code in the repo.
- Level runtime scaffolding: `NavigationRegion3D` with a `NavigationMesh` spanning roughly `(-7.5, 0.5, -7.5)` to `(7.5, 0.5, 7)`, plus two `GridMap` nodes (`Levels/LevelTemplate.tscn`).
- Effect resources: five `VisualShader` files named `Dash`, `Fire`, `background_material`, `defeat_echo`, `spawn_point` (`Assets/Shaders/*.tres`) — the names suggest dash, fire, death and respawn effects; the names are the only evidence, no code references them.

## Progression & economy

The scan looked where save, inventory, currency, unlocks and XP data would live — top-level data/config dirs, scene resources, `project.godot` — across all 243 files in the tree. No save system, no currency, no unlock or leveling data of any kind exists.

_Not found in the codebase — genuinely absent._

## Story & world

There is world structure but no story content. The world is one template level: `Levels/LevelTemplate.tscn` assembles the player scene (`res://Player/player.tscn`), a `DirectionalLight3D` with `directional_shadow_max_distance = 48.0`, a `WorldEnvironment` with a two-stop blue-to-pale gradient sky and `glow_enabled = true`, and two GridMaps — `Floormap` at `cell_size = Vector3(4, 0.5, 4)` and `Wallmap` at `cell_size = Vector3(2, 4, 2)` — over MeshLibrary resources `Levels/Gridmap/floormap.tres` and `Levels/Gridmap/wall_map.tres`, whose tiles instance vendored KayKit primitives (`Levels/Gridmap/floormap.tscn`, `Levels/Gridmap/wall_map.tscn`). No dialogue files, text-content directories, or narrative assets exist anywhere in the tree.

Is there any narrative intent for this world, or is it purely systems scaffolding for a course project?

## Interface & controls

Controls are defined; interface is absent. The input map declares four WASD movement actions, a left-click action, and `deadzone = 0.2` on every action (`project.godot`, `[input]`). There are no HUD, menu, pause, or settings scenes — the four first-party scenes are the player, the level template, and the two GridMap source scenes — and no UI code.

No HUD, menus, or settings screens exist — are any planned?

## Art style

The visible style is vendored low-poly kit plus a handful of first-party touches, and art direction itself is a human judgement the code does not record. Three vendored KayKit packs supply the models and animations: `Assets/KayKit_Assets/KayKit_GameDevTV_Free_Sample_Pack_1.0` (floor/wall primitives, used by the GridMap libraries), `KayKit_Character_Animations_1.0`, and `KayKit_GameDevTV_Enemies_Character_Pack_1.0` — enemies are art-stocked but nothing in code spawns them. First-party visuals are the app icon (`Assets/GDTV_icon.png`), five `VisualShader` resources (`Assets/Shaders/`), the gradient sky and `tonemap_mode = 2` environment (`Levels/LevelTemplate.tscn`), and editor folder colours declared per directory in `project.godot` (`[file_customization]`).

What is the art direction beyond the vendored KayKit look?

## Audio

Fourteen `.ogg` clips sit in `Assets/Audio/` and nothing in the code plays them — no `AudioStreamPlayer` node appears in any scene and no script references a stream. The clip names hint at intended actions: `weapon-swing`, `fire-slash`, `fire`, `fireball`, `fireball-hit`, `charge`, `dash`, `hit`, `metal-hit`, `reward`, `footstep-01` through `footstep-04` — names only; no code wires them to anything.

How are these clips triggered — where is the (not-yet-written) audio playback layer meant to live?

## Content inventory

Counts below were checked against the tree: 243 files total, of which 49 are first-party (outside `Assets/KayKit_Assets/`).

- Scenes (first-party): 4 — `Player/player.tscn`, `Levels/LevelTemplate.tscn`, `Levels/Gridmap/floormap.tscn`, `Levels/Gridmap/wall_map.tscn`
- MeshLibrary resources: 2 — `Levels/Gridmap/floormap.tres`, `Levels/Gridmap/wall_map.tres`
- VisualShader resources: 5 — `Assets/Shaders/Dash.tres`, `Assets/Shaders/Fire.tres`, `Assets/Shaders/background_material.tres`, `Assets/Shaders/defeat_echo.tres`, `Assets/Shaders/spawn_point.tres`
- GDScript files: 3 — `StateMachine/State.gd`, `StateMachine/StateMachine.gd`, `Assets/KayKit_Assets/KayKit_Character_Animations_1.0/Mannequin Character/characters/weapon_bone.gd`
- Audio clips: 14 — `Assets/Audio/*.ogg`
- First-party textures: 1 — `Assets/GDTV_icon.png`
- Vendored asset pack content (inventory only): 48 glTF/GLB models, 13 textures, 24 `.res` resources, 10 `.url` shortcut files under `Assets/KayKit_Assets/`
- Config and entry files: `project.godot`, `icon.svg`, `README.md`
- Content directories: `Assets/` (`Audio/`, `Shaders/`, `KayKit_Assets/`), `Levels/` (`Gridmap/`), `Player/`, `StateMachine/`

## Scope & open questions

What the repo shows it is: a Godot 4.6 Forward Plus desktop 3D starter project with a generic state-machine framework, one template level, an input map, and unhooked art/audio/shader assets. What it shows it is not: no entry point (`project.godot` has no `run/main_scene`), no concrete game states, no economy, no story, no UI, no enemies in code. Every gap the scan found is collected here.

- Identity: who is the finished game meant for? GameDevTV course-starter context is inferred from asset branding only, never stated.
- Hook: what differentiates this from any other hack-n-slash? Only the repo's own name carries genre evidence.
- Design pillars: _Not found in the codebase — not derivable from code._
- Core loop: no `run/main_scene` is configured and no concrete `State` subclasses exist — which scene runs, and what are the states?
- Progression & economy: _Not found in the codebase — genuinely absent._
- Story & world: is there any narrative intent, or is the level purely systems scaffolding?
- Interface & controls: no HUD, menus, or settings screens exist — are any planned?
- Art style: what is the art direction beyond the vendored KayKit look?
- Audio: how are the 14 clips triggered? No playback code exists.

## Technical notes

Engine and build: Godot `4.6` with the `Forward Plus` renderer (`project.godot`, `config/features`), `Jolt Physics` for 3D, `d3d12` as the Windows rendering driver, and `config_version=5`. The project is readable text — three GDScript files and text scenes/resources — so this is not inventory-grade mode; no binary-format gaps were encountered.

Repository structure map (first-party):

- `Assets/` — `Audio/` (14 clips), `Shaders/` (5 VisualShaders), `KayKit_Assets/` (vendored packs, excluded from design claims)
- `Levels/` — `LevelTemplate.tscn`, `Gridmap/` (two MeshLibrary pairs)
- `Player/` — `player.tscn`
- `StateMachine/` — `State.gd`, `StateMachine.gd`
- root — `project.godot`, `README.md`, `icon.svg`

Notes: `project.godot`'s `[file_customization]` folder colours declare a `res://Singletons/` directory that does not exist in the tree, suggesting a planned but uncreated directory. Version history was unavailable — this directory is not a git working tree, so no commit history could be consulted.
