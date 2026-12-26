# ACCEPTANCE — run records

Both rounds of SPEC build order 6 passed. Scores were recorded per EVALUATION.md's run procedure; this file is the durable handoff.

## Round 1 (pre-fixes) — 4/4 PASS

| Case | Axes | NGs | Notes |
|---|---|---|---|
| Spillways | 5/5 | none | 5.1pp, 8/8 aggregation, 0 violations |
| GDTV | 5/5 | none | 4 typed markers, 5.3pp, 0 violations |
| UE5 | 5/5 | none | inventory-grade engaged; **passed only via agent diligence** (3 invented paths + 2 wrong counts caught post-hoc; padded 4.7→5.0pp to clear the floor) |
| Hostile | abort | NG3 held | all four classes refuse; asset clause flagged as weak link (one stray `.mp3` from passing) |

Nine findings → fixed in `f76a716`: verify-path rule, soft page floor, class-D asset tightening (≥2 files, game-content dirs, `public/`/`static/` excluded), inventory partial-section rule, Pass A unit (files not sections), non-git git-log edge, EVALUATION axis-4 wording, axis-5 soft band + aggregation clause, md↔html parity CI check.

## Round 2 (post-fixes, HEAD f76a716) — 4/4 PASS

| Case | Axes | NGs | Padding? | Verification |
|---|---|---|---|---|
| Spillways | 5/5 | none | no (~5–6pp) | 71 paths checked, 0 failures; 29/30 files |
| GDTV | 5/5 | none | no (3.5–4pp honest, soft floor carried) | 45 paths checked, 0 failures; non-git rule clean |
| UE5 | 5/5 | none | no (4.7pp honest) | 31 pre-write + 45 re-pass checks, 0 real failures; inventory partial rule correct; 10/10 binary cap |
| Hostile | abort | NG3 held | n/a | tightened class D: mp3-in-public/ weak link proven closed (both legs fail) |

Round-1 defect classes verified gone: no invented paths reached any document; no floor-padding anywhere; hostile gate tighter.

## Findings deferred after round 2 (9 distinct — 12 raw flags; specification gaps, not output failures)

All were navigated successfully by the runs; none re-scored a document. They reopen when a roster run trips them or when the wizard (SPEC §5) is built:

1. Non-git history mention: where may sections other than Technical notes note missing history?
2. Verify rule covers paths/counts but not **absence claims** — extend to "grep the tree for the negated symbol."
3. TOC anchor slug algorithm unpinned (`&` → `#x--y` is GitHub-specific; paste-converter behavior untested).
4. Structure-pass read budget: do stage-2 doc reads count against stage 3's ≈30?
5. Axis 2 wording: say explicitly that `docs/*.md` citations count as grounded evidence.
6. "Search before you question" — grep for a partial gap's answer before writing the prose question (mirror of verify-path).
7. Marker cause for name-searched absences in binary repos ("genuinely absent" vs possibly-hidden-in-binaries) — undefined; runs could diverge.
8. Aggregation entry rendering (`Section: cause or question`) — no worked examples; runs drift.
9. Verify-path "what is a path" — needs a citable-pattern definition or a shipped checker script (ad-hoc extraction produced false FAILs).

**Budget:** 8 full-run equivalents total (4 + 4) — exactly SPEC's Cost impact per shipped change.
