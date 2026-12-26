# gdd-from-code

Generate a Game Design Document from your game codebase. gdd-from-code is a skill for AI coding agents that scans an existing game repo and drafts a full, structured GDD you can keep editing on [gamedesigndoc.online](https://gamedesigndoc.online) — no blank page.

**How it works:** detect engine → read the repo's structure (README, manifests, config, layout) → targeted read of game code (coverage-first, capped at ~30 files) → fill a 14-section GDD skeleton → write `gdd.md` + `gdd.html` locally → in an interactive session, walk you through every gap it couldn't read from code → optionally post to gamedesigndoc.online.

## Install

**Claude Code**

```sh
git clone https://github.com/Bookfan97/gdd-from-code.git ~/.claude/skills/gdd-from-code
```

**OpenCode**

```sh
git clone https://github.com/Bookfan97/gdd-from-code.git ~/.config/opencode/skills/gdd-from-code
```

## Usage

Open your game repo in your agent and say:

> Generate a GDD from this codebase

The skill scans (structure-first, budget-capped), then writes two files next to your repo root:

- **`gdd.md`** — the readable Markdown document
- **`gdd.html`** — the HTML body posted to gamedesigndoc.online

### Getting it into gamedesigndoc.online

**Default (no setup):** open gamedesigndoc.online, create a document, and paste the contents of `gdd.md` — headings, lists, bold and links all convert to real editor blocks.

**Optional auto-post:** if you have a Pro workspace with API access enabled, mint a key at *Settings → API keys*, put it in `GDD_API_KEY`, and the skill posts the document for you and prints the URL. Gate failures print what to do (including the upgrade link) — your files are written either way.

## What you get

A 14-section GDD in reading order: Identity, Summary, Hook, Design pillars, Core loop, Gameplay systems, Progression & economy, Story & world, Interface & controls, Art style, Audio, Content inventory, Scope & open questions, Technical notes — with a linked table of contents and a summary paragraph opening every section. The scan fills what the code actually shows; everything else gets a typed marker naming *why* it's missing (e.g. `_Not found in the codebase — not derivable from code._`), and every gap is collected in Scope & open questions so you know exactly where to start thinking. Run it interactively and the skill will prompt you through those gaps one question at a time — answer or skip, skipped gaps keep their marker.

Not a game repo? The skill says so and writes nothing.

## Requirements

- An AI coding agent (Claude Code or OpenCode — documented; others likely work untested)
- A game codebase (Unity, Godot, web, or plain folders — engine detection is light)

## License

MIT
