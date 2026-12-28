# Weaknesses — baseline run on UE5_ActionCombat

Skill: gdd-from-code @ main (`/Users/noahday/Documents/Repositories.nosync/Web/gdd-from-code`)
Target: `/Users/noahday/Documents/Repositories.nosync/Unreal/UE5_ActionCombat` (UE 5.6, Blueprint-only, 253 tracked files, single commit "Initial commit")

## 1. Section-by-section: thin / generic / placeholder

Cause labels: **not-derivable** (evidence exists only in unreadable form), **budget-starved** (30-file cap cut it off), **genuinely absent** (the repo has nothing).

| # | Section | Quality | Cause |
|---|---------|---------|-------|
| 1 | Identity | Adequate but generic — engine/version solid, genre hedged | genuinely absent (README is 2 lines, no genre stated) |
| 2 | Summary | Thin, essentially a rephrase of the template origin | genuinely absent (no design docs, empty uproject `Description`) |
| 3 | Hook | Full marker | genuinely absent |
| 4 | Design pillars | Full marker | genuinely absent |
| 5 | Core loop | **Placeholder-grade** — entry point + input actions are real, but the actual loop (combat resolution, scoring, win/lose) is a hedged guess + one prose question | not-derivable (all logic in binary `.uasset` Blueprints) |
| 6 | Gameplay systems | **Filename enumeration, not systems** — lists assets (BP names, IA_* actions), not mechanics; combat/damage/ability/AI behavior absent | not-derivable (Blueprint binaries) |
| 7 | Progression & economy | Full marker | genuinely absent (no save/inventory/currency files of any kind) |
| 8 | Story & world | Thin but honest — one level named, no narrative | genuinely absent |
| 9 | Interface & controls | **One of the two genuinely good sections** — Enhanced Input stack, mappings, touch UI all real, derived from readable .ini + asset names | — |
| 10 | Art style | Thin — correctly says "template/greybox, nothing custom"; little more was derivable | genuinely absent (all art is UE template stock) |
| 11 | Audio | Full marker | genuinely absent (zero audio assets) |
| 12 | Content inventory | **The best section** — real counts with paths | — |
| 13 | Technical notes | Good — engine, plugins, renderer, structure map, binary-skip caveat | — |

No section was **budget-starved**: the cap never fired (see §4).

## 2. Systems the scan MISSED

The repo is Blueprint-only: **every gameplay system lives in binary `.uasset` files**, which scanning.md:46 tells the scanner to skip. Concrete misses:

- **Combat / health / damage** — in `Content/ThirdPerson/Blueprints/BP_ThirdPersonCharacter.uasset` (and any hidden child BPs). The repo is literally named *ActionCombat*; the generated Core loop and Gameplay systems sections contain zero combat mechanics.
- **AI / enemy behavior** — the `GameplayStateTree` plugin is enabled in `ActionCombat.uproject` but no StateTree assets or behavior logic are named anywhere in the output; they would sit inside `Content/` binaries the scan skipped. AI is absent from the whole document.
- **Ability system** — if present (typical for an "ActionCombat" project) it exists only inside Blueprint binaries; nothing in the output acknowledges it as a possibility beyond one hedged line.
- **Level design / encounter layout** — `Content/__ExternalActors__/ThirdPerson/Lvl_ThirdPerson/` holds the level's actor placements (targets, doors, jump pads as placed instances); external-actor bodies were never opened, so the doc says "one level" and nothing about what is in it.
- **Interactable behavior** — `Content/LevelPrototyping/Interactable/{Door,JumpPad,Target}/` asset *names* were caught from the directory listing, but their mechanics (door trigger rules, jump-pad impulse, target scoring) are unread; the doc cannot say what any of them do.
- **HUD / in-game UI** — `Content/Input/Touch/UI_Thumbstick.uasset`, `UI_TouchSimple.uasset`, `BPI_TouchInterface.uasset` were listed as input, but any in-game HUD/widgets inside Blueprint binaries were not found; Interface & controls asserts "No menus, HUD, or settings screens" which may be false (a HUD could live inside `BP_ThirdPersonPlayerController`).

Net: on an Unreal Blueprint repo the scan's real coverage is *filenames + .ini config*, i.e. structure only. The doc reads as competent inventory, near-blind on design.

## 3. Game-signal gate behavior

**PASS.** Evidence that fired: engine manifest — `ActionCombat.uproject` matches the Unreal row of the detection table (scanning.md:11) and satisfies the first gate clause (scanning.md:17). The README keyword clause did **not** independently fire (README contains none of the gameplay-mechanics keywords; "ActionCombat" is not on the keyword list — worth noting: a bare repo named "ActionCombat" with an empty README would pass on the manifest alone, which it did). No ambiguity; gate is unambiguous on this repo.

## 4. Cap / truncation

**The ≈30-file cap never fired — it could not.** The repo contains exactly **8 readable text files total** (`README.md`, `ActionCombat.uproject`, five `Config/*.ini`, `.gitignore`); I read all 8. Everything else (234 `.uasset`, 1 `.umap`, 10 `.fbx`) is skipped by scanning.md:46's own rule. So:

- No truncation note was emitted — correct per skeleton.md:24 (note is required only "when the 30-file cap was hit").
- The truncation-disclosure mechanism would **not** have landed here even if sections starved, because starvation on this repo comes from *binary unreadability*, not the budget — and the procedure has no disclosure line for that cause. I volunteered a caveat bullet in Technical notes ("All gameplay logic lives in binary Blueprint `.uasset` files…"), but nothing in the procedure requires it. **The cap is the wrong guardrail for Unreal: the real cap on a BP repo is 0 readable game files, and the skill's disclosure machinery doesn't cover that case.**

## 5. Ambiguity / contradiction hits (file:line)

1. **scanning.md:46 vs. Unreal reality** — "skip … asset binaries you can't read as text" silently removes 100% of a Blueprint-only repo's gameplay code, but the procedure has no branch for "structure pass found only binaries." Does the run proceed (I proceeded), emit a warning, or abort? Undefined. A faithful reader can't tell whether a config-only GDD is an acceptable output or a degraded run that should say more.
2. **scanning.md:29 internal contradiction** — stage 2 says "directory layout (**two levels deep**)" and, in the same sentence, "**no depth cap**." These pull opposite directions. I resolved it as: two levels for the record in Technical notes, deeper listing allowed for counting (needed 3 levels into `Content/` to classify assets). A literal "two levels only" reading would have lost every asset classification.
3. **scanning.md:33 / SKILL.md:19 — what counts toward ≈30?** Stage 3 says "≈30 files **opened**," but README and configs are opened in stage 2. Does stage 2's ~7 file-bodies count against the 30? I counted everything I opened (honest total: 8), which never mattered here, but on a Unity repo with a big README + 5 config files + 30 scripts the answer changes whether the run truncates. Unresolved by the text.
4. **skeleton.md:17 ("one bullet per found system") — what is a "system" for Blueprints?** Asset filenames are not systems (a `BP_ThirdPersonCharacter` filename says nothing about mechanics). I hedged by listing assets and adding a prose caveat line; the procedure doesn't say whether filename-enumeration satisfies the fill rule or whether an unmechanic-alizable section should be a marker instead. I chose enumeration + hedge (arguably the section should have been closer to a marker).
5. **skeleton.md:34 partial-section marker rule vs. voluntary caveats** — "One marker per empty section — no scatter." My Technical-notes binary caveat and the Core-loop hedge line are neither markers nor found-content; the rules don't define this third category (degraded-derivation disclosure). Harmless here, but a stricter reader could argue I violated the "exactly one line / nothing else" spirit for Core loop (§ skeleton.md:29-34 covers *missing* content; binary-skip content is "present but unreadable" — undefined case).
6. **Minor: scanning.md:12 web-game row is irrelevant here but the engine table's "Plain / unknown → treat as generic" has no guidance for "engine detected but zero readable game code"** — same gap as (1), seen from the detection side.

## 6. Verdict (5 lines, verbatim in run summary)

1. On an Unreal Blueprint repo the skill produces an honest, well-structured *inventory* document — Identity, Interface & controls, Content inventory, and Technical notes are genuinely useful.
2. Every design-bearing section (Core loop, Gameplay systems) collapses to asset-name enumeration plus hedging, because scanning.md:46 skips `.uasset` and that is where 100% of this repo's game design lives.
3. Four of thirteen sections come out as full markers and two more are thin — on the exact repo whose name promises combat, the document contains no combat, no AI, no abilities, and no level content.
4. The ≈30-file budget never bound (8 readable files exist); the real starvation cause is engine-format unreadability, and the procedure's truncation disclosure does not cover that cause at all.
5. Proves the skill's ceiling is the text-readable surface of a repo: strong on config-driven engines (Godot/Unity text assets), structurally blind on Blueprint-only Unreal without a `strings`/asset-import fallback the procedure currently forbids.
