# The gap wizard: prompting the human after generation

Runs **only after** stage 5 has written `gdd.md` and `gdd.html`. Markers first, wizard second — the scan discovers *which* gaps are real; the wizard only upgrades what it found. (Interview-before-generation is rejected by SPEC §5: asking about everything upfront is the interview tax prompt-based generators charge.)

## When it runs — and when it doesn't

Run it only if **all** hold:

1. Generation finished and both files exist,
2. at least one gap exists (a typed marker or a prose question),
3. the session is **interactive** — you can actually put a question to the human and wait for an answer.

Otherwise: **skip silently.** Non-interactive sessions (automated runs, CI, no ask-user capability) leave the document exactly as emitted and say so in the stage-8 report: `N gaps marked — re-run interactively to resolve them.` Never half-run it, never fabricate answers to your own questions.

## How it runs

- **Section by section, in document order.** Under each section heading, list its gaps and ask about them one at a time: rephrase the marker or question into a direct question — `_Not found in the codebase — not derivable from code._` under Art style becomes *"What's the art direction for this game?"*
- **Every gap gets a prompt** — all four marker causes and every prose question are promptable. The Blueprint author knows what the binaries hid; the project owner knows the art direction. The cause tells you how to word the question, not whether to ask.
- **Every question is skippable.** A skipped gap keeps its existing line **verbatim** — the marker stays its typed marker, the question stays its question. The document never degrades; it only improves.
- **An answer replaces the gap line** with the human's content as a plain paragraph or flat bullets. Sanitize into the §6 safe constructs while writing it in: an answer that arrives as a table or blockquote gets rewritten as heading + list structures — the wizard is not an excuse for unsupported markdown.
- **No re-scan.** The wizard never reopens the scan or invents follow-up gaps; it resolves or preserves what stage 5 found. One pass.

## After the answers

Rewrite **both** outputs so they mirror again: `gdd.md` and `gdd.html`, same headings, same order, same text.

- Resolved gaps leave the **Scope & open questions** aggregation; skipped ones stay in it, unchanged.
- Headings, TOC anchors, and section order never change — the wizard touches gap lines only.
- Re-check the §6 constraints on the rewritten file (no tables/blockquotes/HRs/images/task syntax crept in via an answer).

Then continue to delivery (stage 7) — the wizard runs **before** any optional post, so what gets posted already carries the answers.

## Report

Stage 8's summary states the wizard's outcome: how many gaps were offered, resolved, skipped (`wizard: 11 offered, 4 resolved, 7 skipped`), and confirms outputs still mirror.
