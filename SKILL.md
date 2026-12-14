---
name: gdd-from-code
description: Generate a Game Design Document (GDD) from an existing game codebase. Scans the repo structure and game code, then writes a 13-section GDD as gdd.md and gdd.html, optionally posting it to gamedesigndoc.online. Use when asked to generate a GDD, draft or reverse-engineer a game design document, or "turn this repo into a design doc".
---

# gdd-from-code

Scan a game codebase and draft a full GDD — no blank page. The scan is structure-first and budget-capped: it reads what the repo declares and the game code that matters, fills a fixed 13-section skeleton with what it finds, and marks the rest for human decision.

**Outputs** (written to the repo root, always):

- `gdd.md` — the readable Markdown document (also the paste artifact for gamedesigndoc.online)
- `gdd.html` — the HTML body used for posting to gamedesigndoc.online

## Pipeline

1. **Detect engine** — Unity / Godot / Unreal / web / plain folders, and check the game-signal rule. → `references/scanning.md`
2. **Structure pass** — README, docs, manifests, config, entry points, directory layout. Listing only, no depth cap, no file bodies beyond docs/manifests.
3. **Targeted read** — the game-code directories stage 1 picked, prioritised, **soft cap ≈30 files**. On truncation, note it in Technical notes.
4. **Fill the skeleton** — the 13 sections in fixed order, with per-section fill rules. → `references/skeleton.md`
5. **Emit** — write `gdd.md` and `gdd.html`, mirroring each other.
6. **Optional post** — only if `GDD_API_KEY` is set; best-effort, never fails the run. → `references/delivery.md`
7. **Report** — summary: what was read, what was filled, what was marked for decision, post result.

## Hard rules

- **Non-game repo → abort.** No game signal (see `references/scanning.md`) means a friendly refusal and **no files written**. Never emit empty sections from a wrong trigger.
- **Files are always success.** Scan/emit errors may fail the run; delivery problems never do — print the hint from `references/delivery.md` and exit successfully.
- **One marker per gap.** Missing content gets exactly the line `_Not found in the codebase — needs a decision._` — nothing else. See `references/skeleton.md`.
- **Budget is a promise.** The ≈30-file targeted-read cap and the listing-only structure pass are what make cost predictable on any repo.
