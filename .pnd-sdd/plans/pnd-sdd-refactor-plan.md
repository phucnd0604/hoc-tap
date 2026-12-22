# Plan proposal — pnd-sdd-refactor (owner approval required)

Status: spec approved by owner 2026-12-22 as GitHub issue #1
(`pnd-sdd:spec` + `pnd-sdd:approved`); tickets published as issues
#2 (T-01), #3 (T-02), #4 (T-03), #5 (T-04), each with `blocked_by`
edges to #1 (T-02 also to #2). G1/G2 satisfied for publishing;
execution remains gated per ticket (G3 plan approval), except the
authorised scaffolding/retire/landing sequence.

## Done in scaffolding (bounded)

1. `docs/agents/config.md` (GitHub tracker `phucnd0604/hoc-tap` after
   owner correction of the first scaffolding commit's `local`;
   `node check.mjs`).
2. `AGENTS.md` SDD pipeline pointer + `.tmp/` scratch note.
3. `.pnd-sdd/plans/` structure (+ `docs/features/pnd-sdd-refactor/`
   draft retained as working draft; SDD specs live in GitHub Issues).
4. `README.md` note on where specs/tickets/plans live.
5. Verify: `node check.mjs`, `git status`/`git diff --stat`.
6. GitHub issues created (2026-12-22): spec #1, tickets #2–#5;
   legacy tracker doc retired under T-02.

## Remaining restructuring — proposed tickets (not approved)

- T-01 (DECIDED 2026-12-22): tracker = GitHub Issues on
  `phucnd0604/hoc-tap`; config corrected in follow-up commit, six
  `pnd-sdd:*` labels created via `gh label create`. Done 2026-12-22:
  spec issue #1 and ticket issues #2–#5 created with labels and
  `blocked_by` edges.
- T-02 (issue #3, done 2026-12-22): legacy tracker doc retired — file
  removed, references rewritten to the GitHub canonical tracker; only
  historical mentions remain.
- T-03 (independent): branch naming for future work
  (`feat/<slug>`/`fix/<slug>` vs Orca-created branches).
- T-04 (architecture, optional): assess `flashcards.html` module
  boundaries via `pnd-sdd-module-design` before any split. Not
  authorised by scaffolding.

## Sequencing

Land scaffolding only after item 18's CD cards are committed on
`main` and the main worktree is clean. Update 2026-12-22: the 205 CD
cards exist only as uncommitted changes in the main worktree
(HEAD still at the pre-item-18 commit), so landing stops at
ready-to-land until that worktree is committed/clean. Scaffolding
diff is structural only and must remain merge-clean;
`LUT/cards.js` content is never edited here.
