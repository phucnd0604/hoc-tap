# Plan proposal — pnd-sdd-refactor (owner approval required)

Status: proposal only. Gates G1–G3: no tickets, no execution plan, and
no restructuring beyond scaffolding until the owner approves
`docs/features/pnd-sdd-refactor/spec.md` (status: draft).

## Done in scaffolding (bounded)

1. `docs/agents/config.md` (local tracker, `node check.mjs`).
2. `AGENTS.md` SDD pipeline pointer + `.tmp/` scratch note.
3. `.pnd-sdd/plans/` + `docs/features/pnd-sdd-refactor/` structure.
4. `README.md` note on where specs/tickets/plans live.
5. Verify: `node check.mjs`, `git status`/`git diff --stat`.

## Remaining restructuring — proposed tickets (not approved)

- T-01 (owner decision): tracker backend — keep SDD-local
  `docs/features/`, migrate legacy `.scratch/` tracker doc, or switch
  to GitHub Issues (`phucnd0604/hoc-tap`). Blocks any tracker-doc edit.
- T-02 (after T-01): update `docs/agents/issue-tracker.md` or retire
  it so exactly one tracker convention is authoritative.
- T-03 (independent): branch naming for future work
  (`feat/<slug>`/`fix/<slug>` vs Orca-created branches).
- T-04 (architecture, optional): assess `flashcards.html` module
  boundaries via `pnd-sdd-module-design` before any split. Not
  authorised by scaffolding.

## Sequencing

Land scaffolding after item 18 merges to `main` (CD3/CD5–CD10 cards
into `LUT/cards.js`). Scaffolding diff is structural only and must
remain merge-clean; `LUT/cards.js` content is never edited here.
