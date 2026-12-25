# Scan-design audit: gdd-from-code measured against its own known failure

Branch: `research/scan-design-audit` · Date: 2026-12-25 · Evidence: local repo only (files at their current state on `main`, plus commit `be52d67`).

## The known failure, recovered from `be52d67`

Commit `be52d67` ("Tighten the game-signal gate after the hostile-case smoke run failed it", 2026-12-14) — from the diff and message:

- **The hostile case:** a run against a **game-design-document *editor*** passed the game-signal gate — i.e. a repo *about* games, not a game. Recorded in the commit itself: "hostile runs against a game-design-document editor passed the gate — smoke run, DIM #6194" (`references/scanning.md:21`). The old gate was prose matching: `game keywords appear in the README or package manifest — game, gameplay, player, enemy, level, score, physics, roguelike, platformer, RPG, and similar` (old `references/scanning.md`, replaced in the diff). A second documented naive-scan failure: a job-queue package named **pg-boss** passed via dependency-name keyword matching (`references/scanning.md:19`).
- **What the tightening did** (all in the same diff):
  1. Dropped the words `game`, `level`, `RPG` and "and similar" from the keyword list; the surviving list is mechanics-flavoured: `player, enemy, gameplay, physics, wave, score, health, loot, boss, dungeon, roguelike, platformer`.
  2. Added one *structural* bullet: game-project file types `.unity`, `.prefab`, `.tscn`, `.uproject` anywhere in the repo.
  3. Replaced "keywords in package manifest" with "manifest **depends on a game framework**" (phaser, pixi, playcanvas, babylon, kaboom, godot), with the pg-boss lesson as the stated reason.
  4. Added an explicit carve-out: bare "game" / "game design" does not qualify (`references/scanning.md:21`).

In short: the fix changed **which words** count and added one structural signal class. It did not change the primary evidence class, which is still *prose the repo's README chooses to use*.

---

## Ranked findings

Ranked by how much fixing each would change the quality of the generated GDD.

### 1. The gate is still README-prose matching; the fix removed the smoke run's exact words, not the evidence class — the hostile class still passes

`references/scanning.md:19` — the keyword bullet still fires on single words in the README: `player, enemy, gameplay, physics, wave, score, health, loot, boss, dungeon, roguelike, platformer`.

- The hostile class was *tools about games*. Such READMEs routinely use `gameplay` ("design your gameplay loop"), `player` ("share with your players"), `score`/`health` — all four survive the tightening (visible directly in the `be52d67` diff: the old list `game, gameplay, player, enemy, level, score, physics…` lost only `game`, `level`, `RPG`). The carve-out at `scanning.md:21` names only "game" and "game design"; every other word remains a free pass.
- `health` and `score` are polysemous *outside* games too — a monitoring/CI tool README ("score and health of your services", "deployment wave") satisfies three keywords at once. The pg-boss lesson ("dependency names are not gameplay evidence", `scanning.md:19`) was applied to dependency names but **not** to README words, which are the weaker evidence of the two.
- The one structural bullet (`scanning.md:18`) covers exactly three engines' file types. Web and plain repos — the two classes the skill advertises (`README.md:47`) — get no structural path except a framework dependency (`scanning.md:19`, bullet 3), which vanilla-`<canvas>` and Python/LÖVE/Pico-8/Defold games don't have (`game.project`, `.love`, `.p8`, `main.lua` are absent from every list).

**Impact if wrong:** a false pass produces a GDD whose every section is fiction — the single highest-leverage failure mode in the skill. The `be52d67` fix reduced the hit surface; it did not close the class.

### 2. The mirror-image failure: real plain-folder games abort, contradicting the skill's own advertised support — and stage 1's two rules disagree with each other

- Non-engine repos pass only via README keywords or the four scene-file types (`scanning.md:15-19`). A terse-README game — `snake. run with python.` — has no manifest, no scene files, and none of the twelve words → **abort, no files** (`scanning.md:23`, `SKILL.md:27`). Yet `README.md:47` promises support for "plain folders — engine detection is light", and the engine table's own row 4 says plain/unknown is "treat as generic", not "refuse".
- **Internal contradiction inside stage 1:** engine detection accepts a web game when keywords appear "in it [package.json] **or** the README" (`scanning.md:12`), but the gate accepts keywords from the **README only** (`scanning.md:19`). A web game whose package manifest declares itself a game and whose README doesn't use the twelve words is simultaneously *detected as a web game* and *refused by the gate*. The two halves of the same stage are not consistent.

**Impact:** an entire advertised input class gets a refusal instead of a document; and the same repo can trigger both "detected" and "refused" answers depending on which line the agent reads first.

### 3. Fixed stage-3 priority order + the 30-file cap structurally starve story, UI, and every cross-file design property

`references/scanning.md:35-44` fixes the read order: loop → systems → economy → **story (4)** → UI (5) → assets (6, "count and classify, not exhaust"), then hard-stops at ≈30 files.

- On any codebase with more than ~30 relevant files, sections 7–9 (Progression, Story & world, Interface) are fed **leftovers**. A narrative game is scanned mechanics-first every time; the ordering encodes "mechanics matter most" regardless of the actual game.
- What *cannot* be seen at this depth, by construction: design properties that live **across many files** — economy curves, difficulty pacing, spawn tables, level data — because the scan reads a sample of data files and counts the rest (`scanning.md:39`, `:42`). A 3-file sample of 40 level files yields anecdotes, not design. Multi-file mechanics (one feature spanning 15 files) read as fragments.
- Two-level directory listing (`scanning.md:29`, mirrored in `skeleton.md:24`) hides deeply nested content dirs from stage 2's hints, so stage 3 may not even know the story content exists before the cap lands.
- The truncation record is **one line in Technical notes** (`scanning.md:44`, `skeleton.md:24`). Sections starved by the budget look identical to sections whose content doesn't exist — see finding 5.
- Adjacent blind spot: **git history is never consulted**. The structure-pass read list (`scanning.md:29`) contains no VCS metadata, yet commit messages are free, budget-zero evidence of design intent ("add boss phase 2", " nerf loot drop rate") — exactly the Hook/Design-pillars material the skeleton says is missing (finding 4).

**Impact:** the output is systematically mechanics-heavy and narrative/pacing-thin *whatever the game is*, and the document can't tell the reader which thinness was the budget's fault.

### 4. Roughly 4–5 of the 13 sections are placeholder-by-design — the skeleton promises more than a code scan can ever supply

From the fill-from column itself (`references/skeleton.md:12-24`):

| Section | Reality per the skill's own text |
|---|---|
| 3 Hook | "Most repos have nothing here → marker" (`skeleton.md:14`) |
| 4 Design pillars | "Usually → marker" (`skeleton.md:15`) — and the source named is *docs/comments*, not code, so a code scan finding them is the exception |
| 10 Art style | "mostly a human judgement → don't invent it" (`skeleton.md:21`); palette/tone can't be read from a file listing |
| 11 Audio | stage 3 skips unreadable binaries (`scanning.md:46`) — mp3/ogg are only ever *counted*, never characterised |
| 8 Story & world | marker for every non-narrative game |

Sections a scan can genuinely fill: Identity, Summary, Core loop, Gameplay systems, Content inventory (counts), Technical notes — 6 of 13 solid, Progression/Interface conditional. `SKILL.md:8` sells this as "a full GDD — no blank page" and `README.md:40` as knowing "exactly where to start thinking"; a realistic run is close to half marker lines. Design intent also lives in trackers and commits the scan never opens (finding 3), so pillars/hooks are structurally out of reach, not merely absent.

**Impact:** sets the *ceiling* on output quality — no scan strategy inside the current skeleton can make a code-only GDD complete, and the framing oversells what arrives.

### 5. The uniform marker conflates three different causes of emptiness, and misdirects on the sections that use it most

`_Not found in the codebase — needs a decision._` — exactly one line, nothing else (`SKILL.md:29`, `skeleton.md:29-33`):

1. **Genuinely absent** (no dialogue files exist) → the line is accurate and useful.
2. **Not scanned** (budget truncated story reads, `scanning.md:44`) → the line is *false confidence*: the codebase may contain it; the scan didn't look. The evidence (what went unread) is parked in Technical notes (`skeleton.md:24`), far from the reader's gap.
3. **Never code-shaped** (Hook, Design pillars — the fill rules source them from design docs/README, `skeleton.md:14-15`) → "not found **in the codebase**" invites the reader to go grep code for content the skill itself expects to live outside code. For sections where the marker is the *expected* outcome every run, the line carries zero information — it's noise where a reader needs signal.

Compounding wording gap: `SKILL.md:29` states the rule as "Missing content gets exactly the line … nothing else" **without** `skeleton.md:34`'s partial-section qualifier ("write what was found, then the gap as one short prose question"). An agent following SKILL.md alone can marker-ize partial gaps, erasing real findings. `README.md:40`'s framing ("so you know exactly where to start thinking") presumes the reader can tell gap-causes apart, which the single marker makes impossible.

**Impact:** the marker is the reader's only gap UI; making "we didn't look" indistinguishable from "it isn't there" corrupts every decision the reader makes downstream — the document's honesty (the skill's stated core value, `skeleton.md:35`) is preserved in letter and lost in function.

### 6. Direct contradictions between SKILL.md, the references, and README — run-to-run drift

| # | Conflict | Evidence |
|---|---|---|
| a | Structure pass has "no depth cap" vs directory layout read "(two levels deep)" | `SKILL.md:18` vs `scanning.md:29` (and `skeleton.md:24` "top two levels") |
| b | Web detection accepts keywords "in package.json or the README"; the gate accepts README only | `scanning.md:12` vs `scanning.md:19` (see finding 2) |
| c | Stage 2 allows "no file bodies beyond docs/manifests" vs "no source-file bodies except entry points and anything a manifest explicitly declares" | `SKILL.md:18` vs `scanning.md:29` |
| d | Marker rule stated without the partial-section qualifier | `SKILL.md:29` vs `skeleton.md:34` (see finding 5) |
| e | Gate bullet 2 lists `.uproject` as a "file type" though bullet 1 already passes any Unreal manifest | `scanning.md:17-18` — harmless redundancy, but blurs which signal is load-bearing |
| f | README Requirements list "Unity, Godot, web, or plain folders" — omits Unreal, which the engine table supports | `README.md:47` vs `scanning.md:11` |

**Impact:** moderate per-item, but these are the lines an agent resolves ambiguity from; two runs on the same repo can follow different contracts. Cheapest findings to fix.

---

## Implications for the two open decisions

### Scan strategy

1. **Invert the gate's evidence order** (finding 1–2): structural artefacts first — engine manifest, scene/asset file types, game-framework dependency — each being something a repo *contains* rather than *claims*. Extend the file-type list to the advertised plain/web classes (`game.project`, `.love`, `.p8`, `main.lua`+`conf.lua`, a `build`/`dist` target that is a playable artifact). Keep README keywords only as a **corroborating** signal: require ≥2 mechanics words *plus* a structural hint, or demote keywords to a tiebreaker for the plain-folder row. This is the generalisation `be52d67` reached for dependency names but not for prose.
2. **Resolve stage-1's self-contradiction** (finding 2b): one keyword location, one rule — detection and gate must read the same sources or a manifest-declared web game can be detected and refused in the same stage.
3. **Make the budget section-aware, not repo-global** (finding 3): either reserve slices per destination section (e.g. mechanics ≤15 so story/UI/assets keep ≥10) or let stage 2's listing re-order priorities per repo shape — a detected dialogue/text-content dir promotes Story above more systems files. Fixed order + global cap guarantees the same starved sections every run.
4. **Record truncation where it bites** (findings 3, 5): when the cap hits a section's area, the section itself should say the scan was budget-limited — one line in Technical notes cannot annotate gaps three sections away.
5. **Cheap new evidence source:** add git history (recent commit subjects) to the structure pass — near-zero cost, and it is where design intent ("nerf loot rate", "add boss phase 2") actually surfaces for Hook/Design pillars.

### Skeleton

6. **Stop promising completeness** (finding 4): either label Hook/Design pillars/Art style/Audio in the fill rules as **decision sections** (expected-empty for a code scan; say so in the section itself) or split the skeleton's contract — evidence sections vs human sections — so the reader's first page sets the right expectation. The 13-section fixed shape can stay (the site matches by `<h2>`, `skeleton.md:43`); what must change is the claim in `SKILL.md:8` / `README.md:40`.
7. **Differentiate the gap line by cause** (finding 5): the single-marker rule (`SKILL.md:29`) is the root of the misleading cost. Three honest variants — absent / not scanned (budget) / not derivable from code — cost one extra line each and restore the reader's ability to triage. If one canonical line must survive for tooling, keep it for true absence only and put budget-caused gaps under the truncation treatment from implication 4.
8. **Reconcile SKILL.md with the references** (finding 6): SKILL.md should defer to `scanning.md`/`skeleton.md` on any detail (depth, marker qualifiers, allowed stage-2 bodies) rather than restate them — the six drift points above all come from paraphrase.

---
*Evidence base: `SKILL.md`, `README.md`, `references/scanning.md`, `references/skeleton.md`, `references/delivery.md` (current), `git log`, `git show be52d67`. DIM #6193/#6194 referenced only as cited in-repo (`scanning.md:21`, `cc7e01c`); the tracker itself was not queried.*
