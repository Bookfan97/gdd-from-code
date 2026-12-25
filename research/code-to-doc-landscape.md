# Code-to-doc and GDD-template landscape

Research for the wayfinder map on improving the **gdd-from-code** skill. Question: *what do adjacent tools already do, and what is table stakes for a skill that scans a game repo and generates a 13-section GDD?*

**Method.** Primary sources first (product pages, tool repos, canonical guidance); directory/listicle pages used only where they are the only source and marked as such. Web search + direct page indexing on 2026-12-25. Anything not read directly is tagged `[inference]`. Search-limited negative claims ("no X found") reflect the queries run, not proof of absence.

**Subject baseline** (this repo, `SKILL.md` / `references/`): structure-first scan — engine detect + game-signal gate → listing-only structure pass (no cap) → targeted read soft-capped ≈30 files → fixed 13-section skeleton (Identity, Summary, Hook, Design pillars, Core loop, Gameplay systems, Progression & economy, Story & world, Interface & controls, Art style, Audio, Content inventory, Technical notes) → `gdd.md` + `gdd.html`. Unknowns get exactly one verbatim line per empty section: `_Not found in the codebase — needs a decision._`; partial gaps become one prose question; stage-3 truncation is disclosed in Technical notes. Non-game repos abort with no files written.

---

## 1. Dedicated GDD tools (generate/scaffold a GDD)

| Tool | Sections / structure produced | How it extracts input | Unknown-handling | Published critique | Trust |
|---|---|---|---|---|---|
| **Ludo.ai "Project"** ([ludo.ai/features/project](https://ludo.ai/features/project)) | "10+ GDD Sections"; co-writes mechanics, story, characters in a workspace; AI feedback per section; embeds generated art/audio inline | Prompt/idea → AI sections + iterative "Ask Ludo" per section. **No code scanning.** | Not stated; sections are AI-drafted from the description `[inference: gaps get invented]` | None found | Official product page (indexed) |
| **Storyflow** ([storyflow.so](https://storyflow.so/blog/best-game-design-tools-2026)) | GDD board on an infinite canvas: "high concept and pillars, core gameplay loop, mechanics overview, character roster, world and lore, level plans, art direction, UI/UX notes, and a production scope" (search snippet of product page); plus dev task board | Describe the game → AI generates a board pre-populated with the framework ("you start from a full framework, not a blank page") | Not stated | Own blog is a "12 best tools" listicle (self-interested comparison) | Official page via search snippet |
| **Tyrbo.ai GDD generator** ([tyrbo.ai/game-design-document-generator](https://tyrbo.ai/game-design-document-generator)) | Q&A feeds a known section map; incremental rewrite ("change an answer → only the sections it feeds are marked for a rewrite") | **Ask-first**: a few decision-shaped questions before writing, instead of one-line generation | Explicit thesis: "Give a generator one line and it has to invent everything the line leaves out … what comes back is a document for the average game, not for yours." So: don't write what answers didn't feed; mark sections for rewrite when an answer changes | Its critique *is* its positioning (i.e., critique of one-shot generators like this class) | Official page (search snippets) |
| **potnoodledev/game-design-doc-generator** ([GitHub](https://github.com/potnoodledev/game-design-doc-generator)) | Structured **JSON**: game title + mantra, design pillars, feature list, interface design (camera/controls/UI components), art style (description/UI theme/asset specs), music & sound design | One-line game description → Claude API (CLI + web UI). **No repo scanning.** | None; invents from the description `[inference]` | None found | Official repo (indexed) |
| **ityes22/game-design-document** — an Anthropic-format **agent skill** ([GitHub](https://github.com/ityes22/game-design-document)) | **19-section** master structure (40–80 pages) + separate templates: one-page pitch, per-mechanic spec, UX flow, monetization, technical requirements, art direction, competitive analysis; exports `.docx`/`.pdf`/`.pptx`; genre example outlines (roguelike, mobile RPG, shooter) | **4-phase**: (1) discovery interview, 2–3 question batches; (2) outline approval — "confirm sections to skip"; (3) section-by-section writing (2,000–8,000 words each); (4) export scripts. Input is a *concept*, not a codebase | Unknowns are resolved **before** writing, by interview; quality rubric + question-bank reference files enforce it; sections can be explicitly skipped at outline stage | None found (self-described "publisher-grade") | Official repo (indexed) |
| **GameStory-Lab** ([GitHub](https://github.com/simongonzalezdc/GameStory-Lab)) | GDD with mechanics, lore, branching story; **consistency validation**; exports for indies | Prompt-driven (search snippet) | Consistency validation implies cross-section contradiction checks | None found | Repo listing snippet |
| **Lore by Incredible** | — | — | — | — | **Not found.** Exact-phrase and variant searches ("Lore by Incredible", `incredible.io` → ENOTFOUND, Product Hunt, "Lore game design document") surfaced no such product. Nearest homonyms: **Epic Games' "Lore"**, a *version control system* launched at Unreal Fest Chicago 2026 (GitHub `EpicGames` org) — not a GDD tool; and lore-*generating* SEO tools (GameLore AI, Lorelight.ai, SEELE AI, "Game Designer Assistant") with directory-listing pages only. Treat as unverifiable until a URL is supplied. |
| **Lore-adjacent generators** (GameLore AI via [sofarbot directory](https://www.sofarbot.com/tools/-1HTHZEOm-e6), Lorelight.ai, SEELE AI) | Lore entities: factions, characters, quests, dialogue, locations, artifacts | Name/genre/context → generated lore; one (unnamed "Architect" narrative tool surfaced in results) does **entity extraction from your existing documents**: "AI pulls every character, location, item, faction, and concept from your lore … refine any entity or discard a whole extraction run" | User reviews/discards each extracted entity; "pair AI outputs with human review" | Directory reviews only; low-signal marketing pages | Low (directory/listicle) |

**Reading:** every dedicated tool generates *forward from an idea/prompt*. **None of them scans an existing codebase to produce a GDD** — that is the open lane `[inference, based on searches run]`.

---

## 2. Industry GDD templates (Notion and otherwise)

| Template | Sections insisted on | Unknown-handling | Notes / critique | Trust |
|---|---|---|---|---|
| **ai-game.dev — "Free GDD in 12 Sections"** ([source](https://ai-game.dev/docs-md/blog-game-design-document-template.md), updated 2026-11-26) | 1 Overview (pitch, genre/platforms/input, audience/session length, pillars, take/avoid references) · 2 Core loop (loop in one line; first 30s / 5min / 1hr; win-lose-fail) · 3 Mechanics & systems (rule, numbers *with units*, edge cases, connects-to) · 4 Controls · 5 Progression & economy · 6 Content (levels/enemies/items **with stable IDs**) · 7 Art direction · 8 Audio · 9 UI & UX · 10 Technical notes (engine, frame rate, save format, budgets) · 11 Scope & milestones (**explicit out-of-scope list**) · 12 **Decisions (with reasons) and open questions** | Explicit doctrine: "**Open questions marked as open. A visible unknown is better than a confident guess written down as a fact**"; "reasons with every decision"; name the config file instead of copying values (single source of truth) | Directly addresses our target user: "A game already in production without a GDD: ask the agent to **reverse-engineer a first draft from the code** and your notes, then correct it section by section." Common-mistake list: writing once and never updating; mixing decided rules with ideas; copying values that live in code | High (specific, current, agent-native) |
| **Notion Marketplace — "Game Design Document" by pichy_kh** ([notion.com/templates/game-design-document](https://www.notion.com/templates/game-design-document)) | "game's **overview, storyline, gameplay mechanics, aesthetics, scheduling**, and beyond" (marketplace description) | Fill-as-you-go; preformatted subsection examples | Notion has **no first-party GDD template** that surfaced; marketplace is community-authored `[inference]` | Official marketplace page (thin) |
| **Notion Marketplace — "Living GDD" by NotoMantra** ([link](https://www.notion.com/templates/game-design-doc-for-indie-devs)) | "Design Elements" rows: core loop, movement, combat, economy, enemies, levels, art direction, audio, UI, progression — one row per decision, each its own page | Living/modular: "short at the top, detailed only where the team needs detail" | Matches the post-binder consensus (see critique) | Marketplace snippet |
| **Notion community templates via reviews** (review article surfaced alongside [sorceress.games blog](https://sorceress.games/blog/notion-game-design-document-template); attribution partly uncertain) | (a) one template: main sections **Gameplay, Progression, Narrative, Art Direction, Meta Elements**, subsections like Combat and Levels, with descriptions/examples per section; (b) **Rosa Carbo-Mascarell** mobile template: **Summary, Core, Features, Content** | Pre-written examples per subsection stand in for unknowns | "Standard sections found in GDDs, preformatted links to separate Notion pages" | Review article (URL attribution of individual quotes `[uncertain]`) |
| **Game Developer (ex-Gamasutra) guidance** ([gamedeveloper.com](https://www.gamedeveloper.com/game-platforms/gamasutra-expert-blogs-from-design-docs-to-designing-by-no-)) | Not a fixed list; open with "a single, energetic sentence that captures the game — its genre, its setting, and the one thing that makes it different"; living document, start with what you know | "Don't wait until you have every answer to start one — start with what you know, and let the document grow" | Canonical anti-bible position: "the days of any sort of monolithic GDD format or design bible are long gone" | High (industry publication) |
| **ityes22 19-section master** (see §1) | Includes sections templates rarely have: **competitive analysis, monetization, MVP vertical slice** | Interview + approval | Skippable sections at outline stage | Official repo |
| **"Why Game Design Docs Still Matter"** ([gameproductionalchemist.substack.com](https://gameproductionalchemist.substack.com/p/why-game-design-docs-still-matter)) | Modern GDD: elevator pitch, design pillars, target audience, gameplay loop, mechanics, progression & economy, levels, art & audio direction, UI/UX, technical requirements, **scope, risks** | Live-wiki format: short overview + linked pages per system, updated per sprint | Carries the "Common Criticisms of Traditional GDDs" list (see §6) and claims "85% of AAA teams use GDDs" `[snippet; underlying study not verified]` | Credible blog |

---

## 3. Code→doc agents / CLI tools (extraction approaches that instruct)

| Tool | Output structure | Extraction approach | Unknown-handling | Critique | Trust |
|---|---|---|---|---|---|
| **Repomix** ([yamadashy/repomix README](https://github.com/yamadashy/repomix)) | Not docs — packs the repo as file summary + directory structure + files (XML/MD/text) **for an LLM to doc with** | Whole-repo pack; **git-aware**: respects `.gitignore`, `.ignore`, `.repomixignore`; per-file + total **token counts**, `tokenCountTree` threshold view, **`tokenBudget` fails CI** when output is too big; **`--compress` = tree-sitter extraction of function/class signatures only**; Secretlint strips credentials | Budget = hard guard, not disclosure: output still generated but exit non-zero | Secondary guides note lockfiles/generated files eat ~70% of tokens and "blind raw dumps flood attention with noise" ([bigolab comparison](https://bigolab.com/guides/4746-ai-coding-context-repomix-gitingest-pack-repo), secondary) | Official README |
| **Gitingest** ([coderamp-labs/gitingest](https://github.com/coderamp-labs/gitingest)) | Structured text digest (tree + file contents) from a URL or dir | Whole-repo digest; `--include-dir` / `--exclude`; hard caps reported: **10 MB/file, 10,000 files, 20 dir levels, 500 MB output** | Caps are silent truncation limits `[inference]`; documented, unlike most | Same secondary guide compares it head-to-head with Repomix | Official repo listing + secondary guide |
| **autodoc family** (e.g. [dakshjain-1616/AutoDoc](https://github.com/dakshjain-1616/AutoDoc---Autonomous-Documentation-Agent), other `autodoc` CLIs) | `docs/` Markdown / HTML / JSON; README-only mode; `DOCUMENTATION_REPORT.md` | Scan directory → symbols → LLM per symbol/module (`Scanner → Reasoner → DocumentGenerator → DocumentInjector`); reads files **in dependency order**; infers examples **from test files and usage patterns** so examples are grounded; `--dry-run`, `--verbose` lists scanned files | **Confidence scoring**: "each generated documentation element gets a confidence score … Low-confidence items are **flagged for human review rather than silently included**"; `--confidence` threshold (default 0.8) | None found | Official repos (search snippets + README excerpts) |
| **AutoDoc.ai** ([abhro05/AutoDoc.ai](https://github.com/abhro05/AutoDoc.ai)) | README, CONTRIBUTING, API files | Gemini over project structure + source; skips `node_modules`, build dirs; "keeping humans in control" | Human review loop | None found | Official repo snippet |
| **CodeDocs** ([ACM PECC 2025 paper](https://dl.acm.org/doi/full/10.1145/3708035.3736102)) | README.md (evaluated against manually curated docs) | Clone → **traverse structure, parse metadata/structural patterns** → embeddings/RAG for retrieval → **prompt chaining: structure first, then functionality, then visualizations** (one-shot was worse); persona tuning ("Software Development Project Manager" beat "Technical Writer" and "Senior Developer"); respects `.gitignore` (also framed as a **privacy** control) | Not explicit; explicit formatting instructions + section headers were the fix for unstructured output | Peer-reviewed; notes limitations of LLM docs | High (academic) |
| **Repowise** ([repowise.dev/architecture](https://repowise.dev/architecture)) | Architecture pages, mind map, relationship graph, `SUMMARY.md`, `.github/copilot-instructions.md` | Ingestion → **native AST (Python) / tree-sitter (others)** → LLM assembles; MCP server exposes repo search to agents; change-impact marks **stale** docs and re-queues changed files + importers | Staleness marking, not unknown-marking | Vendor page | Vendor docs |
| **code-wiki skill** (nousresearch/hermes-agent, via [verified-skill.com](https://www.verified-skill.com/skills/nousresearch/hermes-agent/code-wiki)) | Repo wiki as markdown + Mermaid, "stable artifact that renders on GitHub" | Agent reads repo on request ("user points at a GitHub URL and asks for documentation") | Not stated | Registry listing only | Medium |

**Scan-strategy comparison (the instructive part):**

- **Whole-repo packing** (Repomix/Gitingest): predictable and cheap to run, but attention dilutes as size grows; the ecosystem answered with *ignores, token budgets, thresholds and tree-sitter compression* — i.e., selectivity is the fix everyone converges on.
- **Structure-first, then selective bodies** (CodeDocs' prompt chain; autodoc's scanner + dependency order): the published pattern that produces coherent docs. This is what gdd-from-code already does (stages 2→3).
- **AST/signature extraction** (doxygen, Repomix `--compress`, Repowise): right for API reference, wrong granularity for *design* intent, which lives in READMEs, data files and scene/config names `[inference]`.
- **RAG/embeddings** (CodeDocs, Repowise): semantic recall at the cost of infrastructure — disproportionate for a one-shot document `[inference]`.
- **Disclosure over silent truncation** is the mature position: Repomix's `tokenBudget` failure, gitingest's documented caps, autodoc's scanned-file listing and report artifact. gdd-from-code's truncation note in Technical notes already matches this.

---

## 4. Engine-native / game-specific doc generators

| Tool | What it produces | Extraction | Relevance |
|---|---|---|---|
| **Godot `--doctool`** (+ `--gdscript-docs`, `--gdextension-docs`) | One **XML file per class** documenting constructors, properties, methods, constants, signals, theme items; `doc_classes/` for GDExtension | Engine binary introspects classes and emits XML; `godot --headless --doctool <dir> --no-docbase --gdscript-docs res://<dir>` | API-reference granularity only. [godocs](https://github.com/godocs-godot/godocs) converts the XML to RST/other formats. **No engine-native GDD output** `[inference from what surfaced]` |
| **Unity** | Nothing engine-native found. Community pipelines convert C#/XML doc comments via doxygen `[search-limited]` | Source comments → doxygen XML | Same conclusion: engines doc *APIs*, not *designs* |
| **Epic "Lore"** (Unreal Fest Chicago 2026) | A **version control system** for Unreal content (CLI/server, GitHub `EpicGames`) | — | Disambiguation only: not a GDD tool, despite the name |
| **gamedev-skills/awesome-gamedev-agent-skills** ([GitHub](https://github.com/gamedev-skills/awesome-gamedev-agent-skills)) | 82 engine/discipline/genre skills + a router; `design-brief` skill writes "premise, first second, main action, round, art direction and observable finish" | Idea-forward (build/design flows), open `SKILL.md` format, cross-agent (Claude Code, Codex, Cursor, OpenCode…) | Closest skill ecosystem; **no codebase→GDD skill found in it** (search-limited) |
| **Other GDD skill/repos** | [android272 one-page GDD template](https://github.com/android272/Game-Design-Document-Template) (README-in-repo doctrine: "add it as your README.md … git gives you versioning"); [Simhyeon/gdengine](https://github.com/simhyeon/gdengine) (GDD creation tool) | Template-first | Reinforces: GDD-as-README-in-repo is an established indie practice |

---

## 5. What's table stakes (appears in ≥3 independent sources)

Section frequency across ai-game.dev (12), ityes22 (19), the Notion cluster (4 templates), Storyflow, Ludo, potnoodledev, the Substack "modern GDD", and our own 13:

| Section family | Seen in | Verdict for our skeleton |
|---|---|---|
| Overview / pitch / high concept / summary | all templates | ✅ we have Identity + Summary |
| Core loop | ai-game.dev, NotoMantra, Storyflow, Substack, us | ✅ Core loop |
| Mechanics / systems | all | ✅ Gameplay systems |
| Progression & economy | ai-game.dev, NotoMantra, Substack, us | ✅ |
| Story / world / narrative | Notion cluster, Storyflow, ityes22, us | ✅ |
| Interface & controls | ai-game.dev (§4 + §9), Storyflow, potnoodledev, us | ✅ |
| Art direction | all | ✅ |
| Audio | ai-game.dev, NotoMantra, potnoodledev, Substack, us | ✅ |
| Content inventory (levels/enemies/items, stable IDs) | ai-game.dev (§6), ityes22, Rosa (Content), us | ✅ |
| Technical notes | ai-game.dev (§10), ityes22, Substack, us | ✅ |
| Design pillars | ai-game.dev, Storyflow, potnoodledev, Substack, us | ✅ |
| **Scope & milestones / out-of-scope** | ai-game.dev (§11), Storyflow (production scope), ityes22 (MVP slice), Substack | ❌ **absent from our 13** — strongest candidate addition [inference] |
| **Decisions & open questions** | ai-game.dev (§12, explicit doctrine), Notion fill-as-you-go convention | ⚠️ we deliberately reject a separate section (one marker per gap instead) — a *position*, not an oversight; note the tension |
| Audience / session length | ai-game.dev, Substack | ⚠️ partly foldable into Identity [inference] |
| Hook / "the one thing different" | Game Developer guide (opening sentence), ai-game.dev take/avoid refs | ✅ we have Hook (usually a marker — matches "most repos have nothing here") |
| Competitive analysis / monetization | ityes22 only | ❌ correctly omitted for light-and-broad scope |

**Table stakes in *behavior*, not just headings:**

1. **Living document, start with what you know** (Game Developer; NotoMantra; Substack) — a generated first draft that admits gaps fits the doctrine; the waterfall "bible" is the rejected form.
2. **A visible unknown beats a confident guess** (ai-game.dev verbatim) — our marker line already implements this; the whole tool class is judged on it (tyrbo's critique of one-shot generators).
3. **Evidence over copying** — name the file/path rather than duplicate values (ai-game.dev); our path-per-finding convention matches.
4. **Report what wasn't read** — Repomix budget failure, gitingest caps, autodoc scan report vs. silent truncation.
5. **Respect ignore files** (Repomix, Gitingest, CodeDocs — also a privacy control) — we hardcode skip list; honoring `.gitignore`-style signals would be the generalized form `[inference]`.

## 6. Published critique (what the field argues)

- **Against traditional GDDs:** static vs. messy/agile reality; "they do not capture the fun"; 100-page rigid documents are gone ([gameproductionalchemist.substack.com](https://gameproductionalchemist.substack.com/p/why-game-design-docs-still-matter)); "the days of any monolithic GDD format or design bible are long gone" ([Game Developer](https://www.gamedeveloper.com/game-platforms/gamasutra-expert-blogs-from-design-docs-to-designing-by-no-)); the "No one reads Design Docs anyway!" refrain is named and rebutted in Frisch & Adam, *Anatomy of a Modern Game Design Document* (slide deck surfaced in search; URL not captured) — counter-claim "85% of AAA teams use GDDs" is a snippet whose underlying study was **not verified**.
- **Against one-shot generators:** Tyrbo's thesis — a generator fed one line "fills [gaps] with the most common choice in the genre … a document for the average game, not for yours"; fix is ask-first, section-fed answers, rewrite-marking on change. This is the sharpest critique aimed at the class gdd-from-code belongs to `[inference: we are one-shot, but code-grounded rather than genre-guessed]`.
- **Against generated code-docs generally:** none specific found; CodeDocs' own paper is the accountability (evaluated vs. manual docs). Autodoc's answer is confidence flagging.
- **GDD failure modes to avoid** (ai-game.dev): never updated; feelings without numbers; decided rules mixed with ideas; values duplicated from code; no out-of-scope list; document the agent can't read.

## 7. What could differentiate (feeding the map's decisions)

Standing preference: **quality of output over engine coverage breadth**. Ranked accordingly:

1. **Skeleton shape:** the 13 sections already clear table stakes; the only widely-specified missing family is **Scope/out-of-scope** (4 sources), which is cheap for a code scan to *partially* ground (build configs, platform targets, unfinished-feature markers) `[inference]`. Decisions/open-questions is deliberately replaced by our marker scheme — keep, but the *report stage* (step 7) is the natural home for a rolled-up list of markers, borrowing ai-game.dev's "visible unknown" doctrine without a new section.
2. **Unknown-handling upgrade path (cheap → rich):** (a) status quo marker line; (b) per-section confidence or provenance tags like autodoc's "found / inferred / not found" — we already have hedged attribution, formalizing three tiers would mirror autodoc's review-list UX at near-zero scan cost; (c) ask-first interviews (ityes22/Tyrbo/Ludo) are the competitor consensus for *concept-forward* tools — not directly adoptable in a non-interactive skill, but the post-run report can surface the top markers as questions to answer next `[inference]`.
3. **Scan strategy:** stay structure-first + capped — validated by CodeDocs (chained structure→functionality beats one-shot), Repomix/Gitingest experience (noise and token ceilings), and our cost promise. Differenciators available inside the cap: honor repo ignore files (privacy + noise, per CodeDocs/Repomix); prefer **data/balance files** (JSON/CSV/`.tres`/ScriptableObjects) for Progression & economy — engines doc APIs, nobody docs design-from-code; disclose scanned-file list like autodoc `--verbose`.
4. **Category position:** every dedicated GDD tool is idea→document; every code→doc tool is API→README. **Code→GDD remains an empty lane** in the registries and lists searched (search-limited): the differentiators to defend are evidence paths, the honesty marker, the truncation note, and the round-trip to gamedesigndoc.online — not more engines.
5. **Consistency pass** (borrowed from GameStory-Lab's "consistency validation" and ai-game.dev's step 4: "list contradictions, missing numbers and systems mentioned but never described") — a post-emit self-check inside the ≈30-file read, i.e., quality without breadth `[inference: cost fits budget]`.

## 8. Gaps in this research

- **"Lore by Incredible" could not be verified** — no official page found; needs a URL from the coordinator before it can be assessed.
- Notion landing pages are thin (marketplace boilerplate); section lists for two templates come from a review article whose URL-to-quote attribution is partially uncertain (marked).
- Unity-side tooling and "awesome-claude-skills" registries were searched but not exhaustively; negative claims are search-limited.
- No published critique of Ludo/Storyflow specifically was found; their comparison content is self-published.
- The "85% of AAA" statistic's primary study was not traced.
