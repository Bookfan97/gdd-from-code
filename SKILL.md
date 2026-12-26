---
name: gdd-from-code
description: Generate a Game Design Document (GDD) from an existing game codebase. Scans the repo structure and game code, then writes a 14-section GDD as gdd.md and gdd.html, optionally posting it to gamedesigndoc.online. Use when asked to generate a GDD, draft or reverse-engineer a game design document, or "turn this repo into a design doc".
---

# gdd-from-code

Scan a game codebase and draft a full GDD — no blank page. The scan is structure-first and budget-capped: it reads what the repo declares and the game code that matters, fills a fixed 14-section skeleton with what it finds, and marks the rest for human decision with a cause.

**Outputs** (written to the repo root, always):

- `gdd.md` — the readable Markdown document (also the paste artifact for gamedesigndoc.online; constrained to the site importer's supported constructs)
- `gdd.html` — the HTML body used for posting to gamedesigndoc.online

## Pipeline

1. **Detect engine** — Unity / Godot / Unreal / web / plain folders, and check the game-signal rule (one signal definition, shared with detection). → `references/scanning.md`
2. **Structure pass** — README, docs, manifests, config, entry points, directory layout (listing only; file bodies only for entry points/manifest-declared files). Detects the inventory-grade condition here. → `references/scanning.md`
3. **Targeted read** — coverage-first (every section reads once before any section reads twice), **soft cap ≈30 files**, plus a bounded ≤10-file binary `strings` sweep. On truncation, the starved section carries its own marker; Technical notes keeps the global line. → `references/scanning.md`
4. **Fill the skeleton** — the 14 sections in fixed order, with TOC, per-section summary paragraphs, typed markers, and the Scope & open questions aggregation. → `references/skeleton.md`
5. **Emit** — write `gdd.md` and `gdd.html`, mirroring each other.
6. **Gap wizard** — interactive sessions only: walk the human through every marker and open question, section by section, skippable per question; rewrite both outputs. Non-interactive sessions skip it entirely. → `references/wizard.md`
7. **Optional post** — only if `GDD_API_KEY` is set; best-effort, never fails the run; happens after the wizard so answers are included. → `references/delivery.md`
8. **Report** — summary: what was read, what was filled, what was marked for decision, wizard outcome (offered/resolved/skipped), post result.

## Hard rules

- **Non-game repo → abort.** No game signal (see `references/scanning.md` — classes A–C structural, D needs co-occurrence) means a friendly refusal and **no files written**. Never emit empty sections from a wrong trigger.
- **Inventory-grade is not abort.** Engine manifest present but every gameplay file binary → emit in inventory-grade mode with `engine-format unreadable` markers. Only *no signal* aborts.
- **Files are always success.** Scan/emit errors may fail the run; delivery problems never do — print the hint from `references/delivery.md` and exit successfully.
- **One typed marker per gap.** Missing content gets exactly one italic line naming its true cause — `not derivable from code` / `scan budget starved` / `genuinely absent` / `engine-format unreadable` — and every marker also appears in the Scope & open questions aggregation. See `references/skeleton.md`.
- **The wizard only upgrades; markers are the fallback.** Interactive sessions may resolve gaps with the human afterwards (`references/wizard.md`); non-interactive sessions ship markers as written. Never answer a gap yourself to avoid the wizard.
- **Budget is a promise.** The ≈30-file targeted-read cap, the ≤10 binary samples, and the listing-only structure pass are what make cost predictable on any repo.
