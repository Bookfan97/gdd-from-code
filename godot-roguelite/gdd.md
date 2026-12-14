# GDTV-Roguelike — Game Design Document

## Identity

GDTV-Roguelike — working name only. A Godot 4.6 project (Forward Plus renderer, Jolt Physics, D3D12 on Windows) organised around a generic state machine, a player scene, and gridmap levels. The name says roguelike; nothing in the repository yet states genre beyond that. Platform: desktop (Windows rendering path configured).

## Summary

This is a starting skeleton, not a game: three GDScript files (a reusable `StateMachine`/`State` pair and a one-line weapon-bone visibility toggle), a player scene, a level template with gridmap floor and walls, and KayKit mannequin animation assets. The README is an untouched GitLab template. What the project intends to become is not yet written down anywhere in the repo.

## Hook

_Not found in the codebase — needs a decision._

## Design pillars

_Not found in the codebase — needs a decision._

## Core loop

No game loop exists yet — only scaffolding that implies one will: a state machine waiting for an initial state (`StateMachine/StateMachine.gd`, `StateMachine/State.gd`) and a player scene with movement input already bound. What does a single run consist of, and what ends it?

## Gameplay systems

- Generic state machine — states enter/exit/transition via a `finished` signal, fed unhandled input and physics ticks (`StateMachine/StateMachine.gd`, `StateMachine/State.gd`)
- Player movement input — WASD (`move_forward/back/left/right`) plus left-click (`click`) defined as project input actions with 0.2 deadzone (`project.godot` `[input]`)
- Player scene exists with attached scenes but no gameplay scripts beyond the shared state machine (`Player/player.tscn`)
- Weapon attachment toggle — a `BoneAttachment3D` script showing/hiding a mesh on an `attacking` flag; a stub, no combat rules (`Assets/KayKit_Assets/…/weapon_bone.gd`)

No combat, enemy, economy, inventory, save, or progression code was found — the systems above are pattern-level, not game rules. Which of these becomes a real system first?

## Progression & economy

_Not found in the codebase — needs a decision._

## Story & world

_Not found in the codebase — needs a decision._ The level layout exists as geometry only (`Levels/LevelTemplate.tscn`, `Levels/Gridmap/floormap.tscn`, `Levels/Gridmap/wall_map.tscn`); no narrative or setting assets.

## Interface & controls

Keyboard + mouse only, defined as project input actions: WASD movement and left-click, deadzone 0.2 (`project.godot` `[input]`). No UI scenes, menus, HUD, or settings screens found.

## Art style

Prototype-stage: KayKit mannequin character with animation pack (`Assets/KayKit_Assets/KayKit_Character_Animations_1.0/`), 14 PNG textures, gridmap level geometry, engine icon. Folder colour coding (red assets, orange levels, yellow player, teal state machine) suggests an organised but early project. No palette, material theme, or style statement exists.

## Audio

14 audio files ship with the assets (KayKit animation pack and project files); no audio playback code (`AudioStreamPlayer`, autoplay, sound managers) was found. No music or sound-design direction exists.

## Content inventory

- Scripts: 3 GDScript files total — `StateMachine/StateMachine.gd`, `StateMachine/State.gd`, `Assets/KayKit_Assets/…/weapon_bone.gd`
- Scenes: 5 — `Player/player.tscn`, `Levels/LevelTemplate.tscn`, `Levels/Gridmap/floormap.tscn`, `Levels/Gridmap/wall_map.tscn`, KayKit mannequin scene
- Audio: 14 files; Textures: 14 PNGs; Data files: none (no `.tres`, `.json`, or `.cfg` besides the engine config)
- Input actions: 5 (`move_forward`, `move_back`, `move_left`, `move_right`, `click`)
- Directories: `Assets/`, `Levels/`, `Player/`, `StateMachine/` — `project.godot` folder colours also reference a `Singletons/` folder that does not exist yet
- Third-party: KayKit Character Animations 1.0 pack

## Technical notes

Godot 4.6 (config features: "4.6", "Forward Plus"), Jolt Physics 3D, D3D12 rendering driver on Windows, config_version 5. Architecture: generic state-machine pattern (`class_name StateMachine`/`State`), scene-per-feature layout, project-level input map rather than per-node handling. README is the default GitLab template — no design docs, glossary, or planning material exists in this repository. Reading budget: structure pass plus all 3 GDScript files (3 of a ≈30-file cap) — no truncation; KayKit asset-pack internals were counted, not read.
