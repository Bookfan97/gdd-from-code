# gdd-from-code improvement spec v1

**Status:** decided, ready to implement. **Destination of the wayfinder map** [Map: improve the gdd-from-code skill](https://dim.lol/GameDesignDoc.Online/ticket/6653) (DIM, team GameDesignDoc.Online). Every decision below was locked in a named ticket; this document is the index, the tickets hold the deliberation.

**Scope:** this repo only. The gamedesigndoc.online side of the pipeline (docs page, API auto-post endpoint, editor import fidelity) and widening engine coverage are out of scope. Implementing this spec is a separate effort guided by this document.

## Evidence base

| Branch (pushed, unmerged) | Holds |
|---|---|
| `research/gdd-craft-benchmarks` | Professional GDD conventions, Rouse failure taxonomy, rubric axes |
| `research/code-to-doc-landscape` | Per-tool comparison, table stakes, unknown-handling verdict |
| `research/scan-design-audit` | Design audit against the hostile-case failure (be52d67) |
| `research/baseline-run` | UE5_ActionCombat run: gdd.md, weaknesses.md, run-log.md |
| `research/smoke-run` | Prior runs: Spillways (Unity, rich), GDTV-Roguelike (Godot, docs-poor) |

## Locked decisions

### 1. Skeleton — 13 → 14 sections (ticket: The GDD skeleton)

- **Fixed section set, adaptive depth.** One list for every game; no genre-adaptive sections. Sections the scan cannot derive always appear as typed stubs, never padded.
- **Section order:** Identity · Summary · Hook · Design pillars · Core loop · Gameplay systems · Progression & economy · Story & world · Interface & controls · Art style · Audio · Content inventory · **Scope & open questions** (new, penultimate) · Technical notes.
- **Identity** gains an explicit *Audience & goals* field — expected to be a "not derivable from code" stub (never invented).
- **Summary** gains a *References* field — factual only (genre tags, metadata from code); never "clone X".
- **Scope & open questions** carries scope/out-of-scope plus an aggregation of every typed marker from the other sections (Bakker appendix pattern).
- **Typed markers replace the uniform line.** One wording per cause, exactly four: `not derivable from code`, `scan budget starved`, `genuinely absent`, `engine-format unreadable` (the fourth added by the baseline run). Stage-3 truncation disclosure moves next to the section it starved, not only into Technical notes.
- **Scannability is template law:** a table of contents with anchor links, and every section opens with a one-paragraph high-level summary before its detail.

### 2. Scan strategy (ticket: Scan strategy)

- **Bounded binary text-extraction pass:** a capped `strings`-style sweep over binary assets (e.g. `.uasset`), mining asset names / property labels as weak signal, marked as derived with provenance. Engine-tooling exports (Unreal CLI) stay out — light-and-broad.
- **Inventory-grade mode:** "engine detected, zero readable game code" gets defined behavior — gate passes, structure run proceeds, document emits with `engine-format unreadable` markers and joins the Scope aggregation.
- **One shared signal definition** for engine detection (stage 1) and the game-signal gate: engine manifest OR structural file types OR keyword evidence — one list, used twice. README prose must co-occur with some structural hint. Fixes both audit findings (README-prose false pass; stage-1/gate clause contradiction).
- **Coverage-first stage-3 ordering:** every section gets one targeted read before any section gets a second. Fix `scanning.md:29`'s self-contradiction to mean per-file recursion depth. Keep the ~30-file soft cap and its (now localized) truncation disclosure — the baseline proved the cap never binds; ordering was the starvation.

### 3. Quality bar (ticket: Improvement priorities)

- **5–15 page band** for the generated document. Gameplay systems is the largest section; Story stays proportional to the game's actual narrative weight.

### 4. Evaluation (ticket: Evaluation method)

- **Standing roster — four real cases, tagged by failure class:**

  | Repo | Probes |
  |---|---|
  | Project Spillways (Unity, docs-rich) | happy path (evidence: DIM #6194) |
  | GDTV-Roguelike (Godot, docs-poor) | typed-marker behavior |
  | UE5_ActionCombat (binary) | inventory-grade mode, 4th marker cause |
  | original hostile case | gate adversarial |

  Add a fifth case only when a new failure class appears.
- **Rubric:** scored checklist over five axes — scannability, code-grounded specificity, calibrated confidence, explicit missing-rationale, coverage-vs-floor — each with a threshold, **plus negative gates:** the run fails outright if the document states a confident guess where the code was silent. Freeform LLM-judge impressions are not acceptable.
- **When it runs:** manual-on-change — the full four-repo rubric run is a gate before any scanning/skeleton change ships, executed by an agent session. CI runs only free structural checks: generated files exist, markers are typed, TOC anchors present, `gdd.md` contains only importer-supported constructs (§6).

### 5. Gap wizard (ticket: Gap wizard and upload-safe markdown profile)

- **Markers first, wizard second.** Generation always completes non-interactively first — `gdd.md` + `gdd.html` are written with typed markers exactly as §1 specifies. Only then, **if gaps exist and the session is interactive**, the skill walks the human through them.
- **Every typed marker and every open question gets a prompt**, presented section by section. **Each question is skippable** — a skipped gap keeps its exact typed marker in the output. The wizard rewrites `gdd.md` and `gdd.html` with each accepted answer.
- **All four marker causes are promptable** — the human may know what the code cannot say (the Blueprint author knows their combat system; the author knows the art direction).
- Non-interactive sessions (no TTY, automated runs, CI) skip the wizard entirely and keep markers. The four-case evaluation roster is unaffected — it grades non-interactive output, which the wizard only ever upgrades.
- Wizard-before-generation (interview-first) is explicitly rejected: the scan is what discovers *which* gaps are real; asking about everything upfront is the interview tax prompt-based tools charge.

### 6. Upload-safe markdown profile (ticket: Gap wizard and upload-safe markdown profile)

The README promises "paste the contents of gdd.md — headings, lists, bold and links all convert." That converter (`markdown-paste.ts` on the site) supports exactly: **ATX headings, bullet lists, ordered lists, paragraphs, and inline bold / italic / code / links.** Tables, blockquotes, horizontal rules, images and checkboxes arrive as raw text lines.

- **Delivery rule:** the generator emits only supported constructs. No tables — structured data becomes heading + list structures; no blockquotes, HRs, images, or task-list syntax anywhere in `gdd.md`.
- **Enforced by the free CI check** (§4): a structural scan of `gdd.md` for unsupported constructs fails the build.

## Build order

0. **Formalize evaluation first** — write the rubric and calibrate its thresholds against the four existing outputs already on disk. Lock the measuring stick before moving anything.
1. Shared signal definition (stage 1 + gate) — one list, co-occurrence rule.
2. Inventory-grade mode + fourth marker cause.
3. Coverage-first ordering + `scanning.md:29` fix.
4. Skeleton output changes: 14 sections, typed markers with localized truncation notes, TOC + per-section summaries, Audience/References fields, Scope aggregation.
5. Bounded binary extraction pass.
6. **Acceptance re-run:** the full roster through the updated skill must pass the rubric, including its negative gates (non-interactive — markers only).
7. **Gap wizard** (§5) — the post-generation interactive pass; it upgrades marker output and therefore does not affect the acceptance run at step 6.

## Cost impact

Full evaluation = 4 repo runs × agent tokens, executed per change (manual-on-change, build order 0 and 6 minimum: ~8 full-run equivalents per shipped change). CI structural checks cost nothing. No crons, no services, no new infrastructure.

## Explicitly deferred

| Item | Why deferred | Reopens when |
|---|---|---|
| Per-element confidence scores (autodoc-style) | An implementation technique usable inside the locked decisions | Rubric calibration shows the calibrated-confidence axis can't be judged without them |
| Chained structure→functionality prompts (CodeDocs) | This is *how* to implement coverage-first, not a separate decision | Coverage-first underperforms in the acceptance re-run (build order 6) |
| Delivery polish (auto-post gate messaging, gdd.html fidelity) | Never resolved by this map's evidence | A delivery-path failure appears in a roster run or user reports |
| README / install-doc rewrite | ~~Deferred~~ — **shipped**: rewritten for 14 sections, typed markers and the wizard once this spec was accepted (post-acceptance commit on `main`) | — |

## Out of scope

- gamedesigndoc.online changes (docs page, API, import fidelity) — a separate effort if ever needed.
- Widening engine coverage (Unreal content support beyond the extraction pass above, mobile, new engines).
- Nothing else: every in-scope question this map could state is either decided above or listed as deferred.
