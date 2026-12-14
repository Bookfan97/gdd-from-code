# The GDD skeleton

Single source of truth for the generated document. Both outputs mirror each other exactly: `gdd.md` (Markdown) and `gdd.html` (HTML fragment).

## Structure

- `# <Title>` — one h1: the document title (repo/package name, cleaned up).
- Thirteen `## <Heading>` sections, **in this order, none skipped**:

| # | Heading | Fill from |
|---|---------|-----------|
| 1 | Identity | Guiding sentence synthesised from the README pitch; title; genre and platforms inferred from engine/manifest/build config. |
| 2 | Summary | README's own description of the game; one short synthesised paragraph on what the game is. |
| 3 | Hook | Design docs / README passages about what makes the game different. Most repos have nothing here → marker. |
| 4 | Design pillars | Explicit values/pillars in docs, or strongly implied design priorities visible in code comments. Usually → marker. |
| 5 | Core loop | Entry points and the main update loop: what the player does minute-to-minute, derived from game-state transitions, loop code, scoring/turn systems. |
| 6 | Gameplay systems | Mechanics code: system/component modules (Unity components, Godot nodes, ECS systems), input handling, physics/interactions. Flat bullet list, one bullet per found system, with its path. |
| 7 | Progression & economy | Save/load, inventory, currency, unlocks, level/XP data files. |
| 8 | Story & world | Dialogue/story/level-data assets, scene structure, text content dirs. |
| 9 | Interface & controls | UI code/menus, input action maps/bindings, settings screens. |
| 10 | Art style | Asset directories, formats, palette/sprite conventions. Say what's visible; art style is mostly a human judgement → don't invent it. |
| 11 | Audio | Sound effects/music assets, audio playback code, audio dirs. |
| 12 | Content inventory | Counts with paths: scenes/levels, prefabs/entities, assets by type, content directories. Flat bullets only. |
| 13 | Technical notes | Engine + version, build tooling, repo structure map (top two levels), **and the stage-3 truncation note when the 30-file cap was hit**. |

## Fill rules

- **Found content** is stated plainly, with paths for anything countable or code-derived.
- **Missing content** gets exactly one line, italic, verbatim:

  `_Not found in the codebase — needs a decision._`

  One marker per empty section — no `TODO:` tokens, no scatter, no separate "Open questions" section.
- **Partial sections** (some findings, real gaps): write what was found, then the gap as one short prose question. The marker line is only for whole-section emptiness.
- **Never invent.** Genre guesses, pillar statements, hook claims without evidence → marker or a hedged "inferred from …" attribution. A starting point that lies is worse than one that's honest about gaps.

## Format constraints

Heading names are **human-readable and stable**: "Art style", "Design pillars", "Story & world" — never schema keys (`artStyle`). Any future machine mapping goes by heading text, not position.

`gdd.md` — Markdown, but **no tables, no blockquotes, no nested lists** (the gamedesigndoc.online paste converter passes those through as literal text). Flat bullet lists, `##` headings, `**bold**`, `*italic*`, `` `code` ``, `[links](https://…)` — all safe.

`gdd.html` — an HTML fragment starting with `<h1>`. Every section heading is `<h2>` (the site's `update_document_section` matches sections by `<h2>` only). Mirror the Markdown exactly: same headings, same order, same text. `<p>`, `<ul><li>`, `<strong>`, `<em>`, `<code>`, `<a href>` — the editor schema drops anything exotic, so don't emit it.
