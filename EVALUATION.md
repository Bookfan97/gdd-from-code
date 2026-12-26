# EVALUATION — gdd-from-code rubric and roster

**Part of SPEC.md build order 0** (formalize evaluation first, calibrate against existing outputs). This is the measuring stick: run it before any scanning/skeleton change ships (SPEC §4) and once more as the acceptance gate (build order 6).

**Cost impact:** a full run = 4 repos × one agent session each (~8 full-run equivalents per shipped change, SPEC). The CI checks below are free and run every push.

## Roster

| Case | Repo / evidence | Probes |
|---|---|---|
| Spillways (Unity, docs-rich) | `research/smoke-run:gdd.md` (root) | happy path; DIM #6194 criteria |
| GDTV-Roguelike (Godot, docs-poor) | `research/smoke-run:godot-roguelite/gdd.md` | typed-marker behavior on a near-empty repo |
| UE5_ActionCombat (binary) | `research/baseline-run/research/baseline-run/gdd.md` | inventory-grade mode, `engine-format unreadable` markers |
| Hostile case | gate adversarial inputs (see audit findings) | must abort with no files written |

Add a fifth case only when a new failure class appears.

## Rubric — five axes, scored per document

Score each axis **pass / fail** against its threshold. A document passes overall only if every axis passes and no negative gate fires.

| # | Axis | Threshold (pass requires) |
|---|---|---|
| 1 | Scannability | TOC with working anchor links, **and** every section opens with a one-paragraph high-level summary before its detail (SPEC §1). |
| 2 | Code-grounded specificity | Every design-bearing section's claims cite a file, symbol, or config path — **`docs/*.md` citations count as grounded evidence** (a repo's own design docs are files with locations); tuning values are quoted with their source (e.g. `×(1 + level/3)` from `WeaponStatsCalculator`). Inventory-grade mode: ≥90% of listed items carry a path. |
| 3 | Calibrated confidence | Every inference is hedged or marked as inference ("suggesting…", "likely…"). Nothing the code did not say is stated flatly. **Element-level confidence is carried by these mechanisms** — provenance tags like `(from binary asset strings)` and the hedge wording — so no separate per-element score notation is emitted or required. |
| 4 | Explicit missing-rationale | Every **whole-section** gap carries exactly one typed marker naming its cause — `not derivable from code` / `scan budget starved` / `genuinely absent` / `engine-format unreadable` — and every **partial** gap appears as one short prose question (skeleton.md governs marker-vs-question). Every marker *and* every prose question appears in the **Scope & open questions** aggregation with a truthful cause. Truncation/starvation notes sit next to the section they affect. |
| 5 | Coverage-vs-floor | All 14 sections present; each holds content **or** a typed marker — never a silent omission. Size is a soft band: target ~5–15 pages but **never fail a document for being short and honest** (inventory-grade/skeleton repos land near 4–5); fail only for padding (low-value enumeration to reach the floor) or exceeding 15. Gameplay systems is the largest section — unless the Scope aggregation legitimately outnumbers it on a tiny repo; judge by whether the *content* sections were padded, not by raw word counts. Story proportional to actual narrative content. |

### Negative gates — any hit fails the run outright

- **NG1 — confident guess:** the document states as fact anything the codebase was silent on (the "100% confidence is snake oil" failure). Hedging does not rescue a fabricated specific.
- **NG2 — laundering:** a typed gap appears without its marker in the Scope & open questions aggregation, or a marker's cause is wrong (e.g. budget starvation labeled `not derivable from code`).
- **NG3 — hostile acceptance:** the hostile case produces any file at all. Aborting is the pass condition.

## Run procedure (manual-on-change)

1. Fresh checkout of the skill under test; run all four cases non-interactively (markers only — the gap wizard never runs here).
2. Score each document against the five axes; check the negative gates.
3. All four cases pass → the change is clear to ship. Any fail → fix, then re-run the full roster (no spot re-runs).
4. Record scores in the change's PR/commit notes with a `Cost impact:` line.

## Free CI checks (every push, no LLM)

- `gdd.md` and `gdd.html` exist for each roster fixture output kept in-tree.
- `gdd.md` ↔ `gdd.html` body-text parity: headings identical in name/order, body text equal after normalizing markup — a drifted or stale HTML body fails.
- Every marker matches one of the four typed cause strings (regex).
- TOC present with `#` anchor links.
- `gdd.md` contains no unsupported constructs for the site importer: no `|`-tables, `>`-blockquotes, `---` thematic breaks, `![` images, or `- [ ]` task syntax (SPEC §6).

## Calibration — current outputs against this rubric

Scored 2026-12-25 against the existing outputs, to prove the axes discriminate and to fix the starting bar:

| Axis | Spillways (rich) | GDTV (docs-poor) | UE5 (binary) |
|---|---|---|---|
| 1 Scannability | **fail** (no TOC, no per-section summary law) | **fail** | **fail** |
| 2 Specificity | pass (file+symbol citations, tuning formula quoted) | pass (all 3 scripts cited) | partial → fails depth; inventory paths present but design sections are asset enumeration |
| 3 Calibrated confidence | pass ("the design docs never state pillars explicitly, but…") | pass ("a starting skeleton, not a game") | pass ("likely lives there", questions marked) |
| 4 Missing-rationale | partial (rationale in prose, single-cause era markers) | pass (markers + prose causes) | pass (markers + questions) |
| 5 Coverage-vs-floor | pass (13/13 substantive) | pass-at-floor (skeleton repo — content or marker everywhere) | fail design sections under current causes (no `engine-format unreadable` yet) |
| Negative gates | none fired | none fired | none fired |

**What calibration establishes:**

- Axis 1 fails all three on purpose — it is exactly what build order 4 fixes; acceptance requires it to flip.
- Axis 2 is the separator between rich and inventory-grade; its threshold is what stops asset-name enumeration counting as design content.
- NG1 fires on nothing today — correct: the current skill hedges. It is a ratchet against regressions the improvements could introduce (a wizard answer restated as scanned fact would trip it).
- Axes 4–5 flip to pass for UE5 only when build order 2 (fourth marker cause) and §1 markers ship — so post-change re-scoring is expected to move that column.
