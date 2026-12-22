---
id: SPC-2026-12-22-pnd-sdd-refactor
status: draft
tracker: local
---

# [pnd-sdd-refactor] SPC-2026-12-22: Bring Hoc-tap to the pnd-sdd standard

## Context

Audit (2026-12-22, branch `phucnd0604/pnd-sdd-refactor`, Zero-Config):
no `docs/agents/config.md`, no `.pnd-sdd/`, no `docs/features/`;
`test_commands` undeclared except in prose (`node check.mjs` in
`AGENTS.md`/`README.md`); `AGENTS.md` had `## Agent skills` but no SDD
pipeline subsection; scratch pointed only at `.scratch/` while `.tmp/`
was already gitignored. Owner request via coordinator: refactor this
repo to the pnd-sdd standard in a fresh worktree, structural only, while
item 18 integrates CD3/CD5–CD10 cards into `LUT/cards.js` on `main`.

## Scope delivered by scaffolding (this branch)

- `docs/agents/config.md` — SDD mode, `tracker: local` (per existing
  `docs/agents/issue-tracker.md`), `default_branch: main`,
  `test_commands: node check.mjs`, `artifact_language: vi`,
  `spec_dir`/`ticket_dir: docs/features`, `plan_dir: .pnd-sdd/plans`.
- `AGENTS.md` — `### SDD pipeline` subsection; scratch covers `.tmp/`
  (SDD default) and `.scratch/` (`check.mjs` output, legacy).
- `.pnd-sdd/plans/` structure; runtime plans gitignored, this proposal
  excepted. `.tmp/` gitignored (already was).
- `README.md` — where specs/tickets/plans live for future CD work.
- No learning content changed: `LUT/cards.js` byte-identical, no card
  content edits, no moves.

## Out of scope — needs owner approval (see plan proposal)

1. Tracker migration: legacy `.scratch/<feature>/` one-file-per-ticket
   (`docs/agents/issue-tracker.md`) vs SDD-local `docs/features/<slug>/`
   combined tickets file vs GitHub Issues on the existing remote
   (`phucnd0604/hoc-tap`). Scaffolding picks SDD-local for SDD work and
   leaves the legacy doc untouched; owner picks the long-term backend.
2. Branch slug: suite pattern is `feat/<slug>`/`fix/<slug>`; this Orca
   branch is `phucnd0604/pnd-sdd-refactor`. Not renamed mid-flight.
3. `GLOSSARY.md` / `docs/adr/` referenced by `docs/agents/domain.md` do
   not exist — created lazily when terms/decisions settle, not upfront.
4. Any module restructuring of `flashcards.html` (architecture/L) —
   not part of scaffolding; needs `pnd-sdd-module-design` first.
5. Landing: this branch must land after item 18 (CD cards into
   `LUT/cards.js` on `main`) merges; diff is structural only so the
   merge stays clean. No push/PR/merge in the scaffolding task.

## Acceptance

- `node check.mjs` exits 0 in this worktree (real output in report).
- `git diff` vs base touches no card content (`LUT/cards.js` unchanged).
- Gates: G1–G3 apply to the out-of-scope items — this spec stays
  `draft` until the owner approves; no tickets/plan execution before.
