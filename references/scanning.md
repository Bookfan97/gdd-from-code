# Scanning: detection, structure pass, budget

## Stage 1 — engine detection and the game-signal gate

Detect the engine from manifests and layout:

| Engine | Signal |
|---|---|
| Godot | `project.godot` |
| Unity | `Assets/` + `ProjectSettings/` (and `.csproj`/`.sln` present) |
| Unreal | `*.uproject` |
| Web game | `package.json` **and** game keywords in it or the README |
| Plain / unknown | none of the above — treat as generic |

**Then apply the game-signal gate.** Proceed only if at least one holds:

- an engine manifest was found (Godot/Unity/Unreal), **or**
- game-project file types exist anywhere in the repo: `.unity`, `.prefab`, `.tscn`, `.uproject` (scene/asset files of an actual game), **or**
- **gameplay-mechanics** keywords appear in the README — player, enemy, gameplay, physics, wave, score, health, loot, boss, dungeon, roguelike, platformer — **or** the package manifest depends on a game framework — phaser, pixi, playcanvas, babylon, kaboom, godot (dependency *names* are not gameplay evidence: a job-queue package called "pg-boss" once passed a naive keyword scan).

Bare "game" or "game design" does **not** qualify on its own: that phrase is equally at home in tools *about* games (this rule exists because hostile runs against a game-design-document editor passed the gate — smoke run, DIM #6194).

No signal → **abort**: one friendly paragraph saying this skill is for game codebases and no game signals were found. Write no files. Do not apologise repeatedly, do not emit empty sections.

Detection is **light**: it decides which directories stage 3 reads. No per-engine deep parsing, no scene-file grammars.

## Stage 2 — structure pass (listing only)

Read: `README` (and `docs/` if present), manifests (`package.json`, `project.godot`, `*.csproj`, `*.uproject`, `Cargo.toml`, `pyproject.toml`, …), build/config files, declared entry points, and the directory layout (two levels deep). **Listing only** — no depth cap, but no source-file bodies except entry points and anything a manifest explicitly declares.

This stage produces the raw material for Identity, Summary, Technical notes, and the directory hints stage 3 uses.

## Stage 3 — targeted read (soft cap ≈30 files)

Prioritise, in order:

1. Entry points and the main game/update loop (Core loop).
2. Systems and mechanics code — components, ECS systems, gameplay modules (Gameplay systems).
3. Save/economy/inventory/level data (Progression & economy).
4. Story/dialogue/world content (Story & world).
5. Input/UI bindings and screens (Interface & controls).
6. Asset and content directories — enough to count and classify, not to exhaust (Art style, Audio, Content inventory).

**Soft cap: ≈30 files opened.** When the cap is hit, stop, remember what was skipped, and record one line in Technical notes: which areas went unread because of the budget. The truncation note is part of the output, not a failure.

Skip always: `node_modules/`, `Library/`, `.git/`, build outputs, binaries, vendored deps, lockfiles, minified bundles, asset binaries you can't read as text.

## Cost posture

The budget is the promise: structure pass is listing-only with no cap; targeted read is ≤≈30 files; nothing here loops over the whole tree reading bodies. If a repo is enormous, the cap makes the run the same size as on a small one.
