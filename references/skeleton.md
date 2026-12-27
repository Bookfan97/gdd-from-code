# The GDD skeleton

Single source of truth for the generated document. Both outputs mirror each other exactly: `gdd.md` (Markdown) and `gdd.html` (HTML fragment).

## Structure

- `# <Title>` — one h1: the document title (repo/package name, cleaned up).
- **`## Contents`** — a table of contents: one bullet per section, each a working anchor link (`- [Identity](#identity)`). Required; readers sample and bail. **Slug convention (GitHub-style, fixed):** lowercase; each space becomes one `-`; every other non-alphanumeric character — including `&` — is **deleted, not replaced**, so dropping the `&` in `Progression & economy` leaves two spaces and therefore two dashes: `#progression--economy`, and `Scope & open questions` → `#scope--open-questions`. The worked examples are normative; never collapse or merge dashes.
- Fourteen `## <Heading>` sections, **in this order, none skipped**:

| # | Heading | Fill from |
|---|---------|-----------|
| 1 | Identity | Guiding sentence synthesised from the README pitch; title; genre and platforms inferred from engine/manifest/build config. Includes an **Audience & goals** line — what the code says about who this is for (almost always a `not derivable from code` marker; never invent one). |
| 2 | Summary | README's own description of the game; one short synthesised paragraph on what the game is. Includes a **References** line — factual genre tags/metadata pulled from code or manifests only; never "clone X". |
| 3 | Hook | Design docs / README / recent git history about what makes the game different. Most repos have nothing here → marker. |
| 4 | Design pillars | Explicit values/pillars in docs, or strongly implied design priorities visible in code comments. Usually → marker. |
| 5 | Core loop | Entry points and the main update loop: what the player does minute-to-minute, derived from game-state transitions, loop code, scoring/turn systems. |
| 6 | Gameplay systems | Mechanics code: system/component modules (Unity components, Godot nodes, ECS systems), input handling, physics/interactions. Flat bullet list, one bullet per found system, with its path. |
| 7 | Progression & economy | Save/load, inventory, currency, unlocks, level/XP data files. |
| 8 | Story & world | Dialogue/story/level-data assets, scene structure, text content dirs. |
| 9 | Interface & controls | UI code/menus, input action maps/bindings, settings screens. |
| 10 | Art style | Asset directories, formats, palette/sprite conventions. Say what's visible; art style is mostly a human judgement → don't invent it. |
| 11 | Audio | Sound effects/music assets, audio playback code, audio dirs. |
| 12 | Content inventory | Counts with paths: scenes/levels, prefabs/entities, assets by type, content directories. Flat bullets only. |
| 13 | Scope & open questions | What the repo shows it *is* and isn't (platforms, engine, feature set visible in build config) — plus **the aggregation**: every marker and open question from all other sections, one bullet each, rendered exactly as `- <Section>: <statement>` — markers restate their cause (`- Design pillars: not derivable from code.`); questions are copied **byte-for-byte from their section text** (any lowercase example above is illustrative only — the section's own wording and capitalization win). A typed marker counts as a gap wherever it appears, standalone line or inside a bullet. This section is written last; it exists so a scope-scanning reader sees every gap in one place. |
| 14 | Technical notes | Engine + version, build tooling, repo structure map, inventory-grade mode note when applicable, and the global budget line when the 30-file cap was hit. |

**Every section opens with one-paragraph high-level summary before its detail** (Rouse's rule: these documents are reference materials, not novels).

**Size target: ~5–15 pages — an aspiration, never a quota.** Do not pad to reach 5: a short honest document (inventory-grade repos and code skeletons routinely land near 4) passes; config enumeration, filler prose, or restated bullets to hit the floor fail the "reference materials, not novels" rule. Gameplay systems is the largest section — including on tiny repos where the Scope & open questions aggregation runs long: grow that section with real code findings or let Scope lead, but never grow either with padding. Story & world stays proportional to the game's actual narrative content — a systems game gets a thin Story section and that is correct.

## Fill rules

- **Found content** is stated plainly, with paths for anything countable or code-derived. Binary-derived bullets are tagged `(from binary asset strings)`.
- **Missing content** gets exactly one marker line, italic, cause named — pick the true cause:

  | Marker | Cause |
  |---|---|
  | `_Not found in the codebase — not derivable from code._` | The gap is human knowledge (intent, audience, art direction, pillars). |
  | `_Not found in the codebase — scan budget starved._` | The budget ran out before this section's read (stage 3 places this in the starved section). |
  | `_Not found in the codebase — genuinely absent._` | Looked for it where it would live; the repo doesn't have it. |
  | `_Not found in the codebase — engine-format unreadable._` | Inventory-grade mode: the content exists only in binary engine assets the scan can't read. |

  **Name-searched absences in inventory-grade repos:** if files of that class exist but only inside binaries (e.g. `SoundWave` assets present, unreadable) → `engine-format unreadable`; if no file of that class exists anywhere in the tree (no audio files of any kind) → `genuinely absent`. Never pick between the two by guesswork — check both the tree and the binary names first.

  **Cause boundary (fixed):** the intent-class sections — Audience & goals, Design pillars, Hook, and any art-direction judgement — are **always** `not derivable from code`: the answer exists only in a human, so no amount of searching changes the cause. `genuinely absent` is only for code/asset/config classes whose natural homes were searched and hold nothing (economy systems, save data, HUD code, music files). `engine-format unreadable` is only when binaries own the class.

  One marker per empty section — no `TODO:` tokens, no scatter. **Every marker, and every partial gap, appears in the Scope & open questions aggregation** — that is a requirement, not a convenience.
- **Partial sections** (some findings, real gaps): write what was found, then the gap as one short prose question, and list that question in the aggregation too. The marker line is only for whole-section emptiness. **Search before you question:** before writing a prose question, grep the tree for the thing where it would live — a question the scan could have answered itself is a false gap (mirror of the verify-before-citing rule below).
- **Never invent.** Genre guesses, pillar statements, hook claims without evidence → marker or a hedged "inferred from …" attribution. A starting point that lies is worse than one that's honest about gaps. **Verify before citing:** a citable path is a repo-relative filesystem path or `res://…` path containing a `/` or ending in a known file extension — check every one with `ls`/`find` from the repo root, and check every count against the tree (`find | wc`) — an acceptance run once invented three plausible-looking paths; they scored as fiction until caught. **Negative claims get the same treatment:** before writing "no X exists", grep the tree for X's node/symbol/file name — an absence read off a partial read is a guess. **A zero-hit grep is not verified until a standalone re-query confirms it** — a combined-argument grep can silently under-report, and a broken grep manufactures a false `genuinely absent`. A path that fails verification becomes a hedged description or a marker, never a guess.

## Format constraints

Heading names are **human-readable and stable**: "Art style", "Design pillars", "Story & world" — never schema keys (`artStyle`). Any future machine mapping goes by heading text, not position.

`gdd.md` — Markdown, constrained to what the gamedesigndoc.online paste converter actually handles. **Never emit:** tables, blockquotes, nested lists, horizontal rules (`---`), images (`![…]`), task-list syntax (`- [ ]`) — the converter passes those through as literal text lines. **Safe:** `##` headings, `## Contents` anchor links, flat bullet lists, paragraphs, `**bold**`, `*italic*`, `` `code` ``, `[links](https://…)`. Structured data becomes heading + list structures, never a table. (A free CI scan fails the build on any unsupported construct.)

`gdd.html` — an HTML fragment starting with `<h1>`. Every section heading is `<h2>` (the site's `update_document_section` matches sections by `<h2>` only) — including `Contents` and `Scope & open questions`. Mirror the Markdown exactly: same headings, same order, same text. `<p>`, `<ul><li>`, `<strong>`, `<em>`, `<code>`, `<a href>` — the editor schema drops anything exotic, so don't emit it.
