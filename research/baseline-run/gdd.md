# ActionCombat

## Identity

ActionCombat is an Unreal Engine 5 project (`ActionCombat.uproject`, EngineAssociation 5.6). The README's pitch is one line: "Developed with Unreal Engine 5". The project identifies itself as `Third Person BP Game Template` in `Config/DefaultGame.ini`, and the layout matches the UE5 Third Person Blueprint template. Genre is not stated anywhere — inferred only from the repo name and template as a third-person action game. Target hardware is Desktop with DX12 (`Config/DefaultEngine.ini`).

## Summary

The README describes no game beyond "Developed with Unreal Engine 5". Synthesized from the repo: a third-person action-combat prototype built on the UE5 Third Person Blueprint template, with one playable level, Enhanced Input actions, touch-screen controls, and a small set of prototype interactables (door, jump pad, target).

## Hook

_Not found in the codebase — needs a decision._

## Design pillars

_Not found in the codebase — needs a decision._

## Core loop

- Entry point: `GameDefaultMap=/Game/ThirdPerson/Lvl_ThirdPerson` with `GlobalDefaultGameMode=/Game/ThirdPerson/Blueprints/BP_ThirdPersonGameMode` (`Config/DefaultEngine.ini`).
- Player state lives in `Content/ThirdPerson/Blueprints/BP_ThirdPersonCharacter.uasset`, driven by Enhanced Input actions `IA_Move`, `IA_Jump`, `IA_Look`, `IA_MouseLook` (`Content/Input/Actions/`).
- The level contains interactable target, door, and jump-pad prototypes (`Content/LevelPrototyping/Interactable/`), suggesting a move-shoot-targets loop.
- The minute-to-minute loop (combat resolution, scoring, win/lose) is implemented in Blueprint assets, which are binary and unreadable as text.

What does a play session actually ask the player to do, and when does it end?

## Gameplay systems

- Third-person character: `Content/ThirdPerson/Blueprints/BP_ThirdPersonCharacter.uasset`
- Game mode: `Content/ThirdPerson/Blueprints/BP_ThirdPersonGameMode.uasset`
- Player controller: `Content/ThirdPerson/Blueprints/BP_ThirdPersonPlayerController.uasset`
- Input actions (Enhanced Input): `Content/Input/Actions/IA_Move.uasset`, `IA_Jump.uasset`, `IA_Look.uasset`, `IA_MouseLook.uasset`
- Input mapping contexts: `Content/Input/IMC_Default.uasset`, `Content/Input/IMC_MouseLook.uasset`
- Touch controls: `Content/Input/Touch/UI_Thumbstick.uasset`, `UI_TouchSimple.uasset`, `BPI_TouchInterface.uasset`
- Interactables: `Content/LevelPrototyping/Interactable/Door/`, `JumpPad/`, `Target/`
- Gameplay StateTree plugin enabled in `ActionCombat.uproject` (AI/behavior logic likely lives there, in binary assets)

Combat, damage, ability, and AI behavior code is Blueprint-only and could not be read as text.

## Progression & economy

_Not found in the codebase — needs a decision._

## Story & world

- One level: `Content/ThirdPerson/Lvl_ThirdPerson.umap` (with external actors under `Content/__ExternalActors__/ThirdPerson/Lvl_ThirdPerson/`).
- No dialogue, narrative, or world-text directories exist.

Is there any narrative intent for this level, or is it purely a combat sandbox?

## Interface & controls

- Enhanced Input is the input stack: `DefaultPlayerInputClass=/Script/EnhancedInput.EnhancedPlayerInput` (`Config/DefaultInput.ini`).
- Keyboard/mouse actions: move, jump, look, mouse-look (`Content/Input/Actions/`), contexts `IMC_Default` and `IMC_MouseLook`.
- Touch interface: on-screen thumbstick and simple touch UI (`Content/Input/Touch/`), with a `BPI_TouchInterface` blueprint interface.
- Viewport mouse capture is `CapturePermanently_IncludingInitialMouseDown` (`Config/DefaultInput.ini`).
- No menus, HUD, or settings screens found as separate assets.

## Art style

- UE5 template mannequin characters: meshes, materials, textures, animation rigs under `Content/Characters/Mannequins/`.
- Prototype-grid level materials (`M_PrototypeGrid`, `MI_PrototypeGrid_Gray`, flat-color materials) and primitive meshes (cube, cylinder, ramp, chamfer cube FBX) under `Content/LevelPrototyping/`.
- Everything visible is UE5 template or greybox prototype art; no custom art direction is present in the file tree. Art style beyond that is a human judgement.

## Audio

_Not found in the codebase — needs a decision._

## Content inventory

- Levels: 1 — `Content/ThirdPerson/Lvl_ThirdPerson.umap`
- Blueprint/asset files: 234 `.uasset` total
- Static meshes: 10 `.fbx` sources plus derived `.uasset` meshes in `Content/LevelPrototyping/Meshes/`
- Input: 4 input actions, 2 mapping contexts, 3 touch assets in `Content/Input/`
- Blueprints (top level): 3 in `Content/ThirdPerson/Blueprints/`
- Interactable prototypes: 3 categories (Door, JumpPad, Target) in `Content/LevelPrototyping/Interactable/`
- Textures/materials: mannequin set in `Content/Characters/Mannequins/`, grid set in `Content/LevelPrototyping/Materials/` and `Textures/`
- No audio, UI widget, save-data, or dialogue assets found

## Technical notes

- Engine: Unreal Engine 5.6 (`ActionCombat.uproject`), Blueprint-only — no `Source/` directory, no C++ classes.
- Plugins: `ModelingToolsEditorMode` (editor-only), `GameplayStateTree`.
- Renderer: DX12 (`DefaultGraphicsRHI_DX12`), forward shading off, anisotropic filtering off, Desktop hardware target (`Config/DefaultEngine.ini`).
- Input: Enhanced Input classes (`Config/DefaultInput.ini`).
- Build tooling: none in repo — no `Source/`, no `.Target.cs`, no CI config; opened and built by the Unreal Editor directly.
- Repo structure (top two levels): `ActionCombat.uproject` — project manifest; `Config/` — five Default*.ini files; `Content/` — `Characters/`, `Input/`, `LevelPrototyping/`, `ThirdPerson/`, `__ExternalActors__/`, `__ExternalObjects__/`; `README.md`, `.gitignore`.
- All gameplay logic lives in binary Blueprint `.uasset` files, which the scan skips as unreadable asset binaries; only configuration and directory structure could be read.
