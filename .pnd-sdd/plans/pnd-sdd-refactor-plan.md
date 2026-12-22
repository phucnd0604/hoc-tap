# Plan proposal — pnd-sdd-refactor (owner approval required)

Status: proposal only. Gates G1–G3: no tickets, no execution plan, and
no restructuring beyond scaffolding until the owner approves
`docs/features/pnd-sdd-refactor/spec.md` (status: draft).

## Done in scaffolding (bounded)

1. `docs/agents/config.md` (GitHub tracker `phucnd0604/hoc-tap` after
   owner correction of the first scaffolding commit's `local`;
   `node check.mjs`).
2. `AGENTS.md` SDD pipeline pointer + `.tmp/` scratch note.
3. `.pnd-sdd/plans/` structure (+ `docs/features/pnd-sdd-refactor/`
   draft retained as working draft; SDD specs live in GitHub Issues).
4. `README.md` note on where specs/tickets/plans live.
5. Verify: `node check.mjs`, `git status`/`git diff --stat`.

## Remaining restructuring — proposed tickets (not approved)

- T-01 (DECIDED 2026-12-22): tracker = GitHub Issues on
  `phucnd0604/hoc-tap`; config corrected in follow-up commit, six
  `pnd-sdd:*` labels created via `gh label create`. Remaining under
  T-01: create the spec issue and ticket issues when the owner
  approves (G1–G3 still gate this; not created silently here).
- T-02 (owner decision): update `docs/agents/issue-tracker.md` or retire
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
