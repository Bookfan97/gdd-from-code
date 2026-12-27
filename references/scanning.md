# Scanning: detection, structure pass, budget

## Stage 1 — engine detection and the game-signal gate

**One signal definition, used twice** — the same list decides *what engine this is* (below) and *whether this is a game at all* (the gate). There is no second, stricter copy: stage 1 and the gate read this section and agree.

Detect the engine from manifests and layout:

| Engine | Signal |
|---|---|
| Godot | `project.godot` |
| Unity | `Assets/` + `ProjectSettings/` (and `.csproj`/`.sln` present) |
| Unreal | `*.uproject` |
| Web game | `package.json` whose manifest **or** README carries gameplay keywords (class D below) |
| Plain / unknown | none of the above — treat as generic |

**The game-signal gate.** Proceed only if at least one *structural* class holds, or if keyword evidence co-occurs with structure:

- **Class A — engine manifest:** Godot / Unity / Unreal manifest found, **or**
- **Class B — game-project file types anywhere in the repo:** `.unity`, `.prefab`, `.tscn`, `.uproject`, `game.project`, `.love`, `.p8`, **or**
- **Class C — the package manifest depends on a game framework:** phaser, pixi, playcanvas, babylon, kaboom, godot (dependency *names* are not gameplay evidence: a job-queue package called "pg-boss" once passed a naive keyword scan), **or**
- **Class D — gameplay keywords co-occurring with structure:** gameplay-mechanics keywords — player, enemy, gameplay, physics, wave, score, health, loot, boss, dungeon, roguelike, platformer — appear in the README **or the package manifest's description/keywords fields** (one rule, both places, always), **and** the repo also shows class B or C evidence **or** game-asset evidence: **≥2 audio or sprite/tile files** (not logos or screenshots) inside directories conventionally named for game content — `Assets/`, `assets/`, `res/`, `resources/`, `art/`, `sprites/`, `audio/`, `sfx/`, `music/`. Web-convention directories (`public/`, `static/`) do **not** count: site icons and a notification chime are not game assets (one stray `.mp3` in a docs site's `public/` was the identified weak link).

Classes A, B, C pass on their own: they are structure, not prose. Class D alone never passes — README prose about games is the evidence class that let a game-design-document *editor* through (smoke run, DIM #6194) and let a monitoring tool's "score and health of your services" prose qualify. Bare "game" or "game design" never qualifies, with or without structure.

**Accepted limitation:** a plain text-only game whose README uses none of the class D words and ships no assets still aborts. That false-abort is accepted — a false pass produces a GDD whose every section is fiction.

No signal → **abort**: one friendly paragraph saying this skill is for game codebases and no game signals were found. Write no files. Do not apologise repeatedly, do not emit empty sections.

Detection is **light**: it decides which directories stage 3 reads. No per-engine deep parsing, no scene-file grammars.

## Stage 2 — structure pass (listing only)

Read: `README` (and `docs/` if present), manifests (`package.json`, `project.godot`, `*.csproj`, `*.uproject`, `Cargo.toml`, `pyproject.toml`, …), build/config files, declared entry points, and the directory layout — **list directories recursively with no listing cap**; the only depth rule is per-file: file bodies are never followed (imports/requires are not chased) except entry points and anything a manifest explicitly declares, and those count against stage 3's budget. **Listing only.**

This stage produces the raw material for Identity, Summary, Technical notes, and the directory hints stage 3 uses. It also detects the **inventory-grade condition** (next section) before stage 3 runs.

**Inventory-grade condition — engine manifest present, zero readable game code** (every gameplay file is a binary the scan skips, e.g. Blueprint-only Unreal): do **not** abort and do **not** pretend. Run stage 3 against what *is* readable — configs, manifests, file trees, asset names — and emit the document in inventory-grade mode. The skeleton's whole-section rule still governs: a design section wholly owned by binaries gets the `engine-format unreadable` marker; a partially readable section (some config evidence, binary depth missing) gets its findings plus one prose question, exactly like any other partial section. Content inventory carries the file tree honestly, and Technical notes states the mode. The structure pass already found the design lives in binaries; say so where the reader will look.

## Stage 3 — targeted read (soft cap ≈30 files)

**Coverage-first ordering.** Budget is spent in two passes so no section is starved by position:

- **Pass A — one read per section.** Every one of the 14 skeleton sections gets its single best target read first: entry points/main loop (Core loop), systems code (Gameplay systems), save/economy data (Progression & economy), story/dialogue content (Story & world), input/UI bindings (Interface & controls), asset dirs counted+sampled (Art style, Audio, Content inventory), docs passages (Hook, Design pillars — **already read free in stage 2: mine what's on disk at no cost; only going beyond the stage-2 scope re-opens a doc as a stage-3 read**), build/config (Identity, Summary, Scope & open questions, Technical notes). **The unit is the file, not the section:** one README opened for four sections is one read; the promise is that no *section* goes unread, not that sections consume distinct files.
- **Pass B — value-ordered second reads.** Only after every section has evidence (or a known gap) does the budget buy second reads, deepest-value first: more systems code, more economy/story/UI files. The structure pass's per-section target map feeding these reads *is* the structure→functionality chaining (peer-reviewed finding): structure first, functionality second, never one-shot.

Priority is therefore *coverage before depth*: on any repo bigger than the cap, story and UI get their first read before mechanics get their fifth.

**Soft cap: ≈30 files opened** across both passes. **The count is distinct files opened for document evidence in stage 3:** stage-2 docs/manifest reads and all structure-pass listings are free and never count toward this cap; re-opening an already-counted file, tree-wide greps, and verification-only reads (including a `strings` sample taken only to check a claim) are free; binary `strings` samples that contribute document evidence are counted separately (≤10). Two compliant runs must therefore report the same totals. When the cap is hit, stop and record the starvation per section: each section that didn't get its first (or second) read gets the `scan budget starved` marker **in that section**, and Technical notes keeps one global line. The disclosure lives next to the gap it caused, not three sections away.

**Bounded binary extraction.** Binary asset files (e.g. `.uasset`) are not read as documents, but up to **10 of them** may be sampled with a `strings`-style sweep: readable asset names and property labels are weak evidence — usable as bullets (each tagged `(from binary asset strings)`) and to inform the inventory, never as the sole basis for a design claim. Vendor packs excluded. This is what turns Blueprint-only repos from blind to thin-but-honest.

Skip always: `node_modules/`, `Library/`, `.git/`, build outputs, binaries outside the bounded sweep, vendored deps, lockfiles, minified bundles.

Adjacent free evidence: when docs are thin **and the target is a git working tree**, `git log --oneline -20` costs no budget and often carries design intent ("add boss phase 2") — structure-pass material for Hook and Design pillars. Not a git repo → skip silently: one Technical-notes line saying history was unavailable, plus at most one hedged clause in the section where the evidence would have landed (e.g. Hook: "commit history was unavailable to confirm this"). No other section mentions it.

## Cost posture

The budget is the promise: structure pass is listing-only; targeted read is ≤≈30 files (plus ≤10 binary string-samples, which are single commands each); nothing here loops over the whole tree reading bodies. If a repo is enormous, the cap makes the run the same size as on a small one.
