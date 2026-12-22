# pnd-sdd configuration

Per-repo configuration for the `pnd-sdd` suite. Mode is **SDD** while this
file is present. Read it before doing anything, then use the `pnd-sdd`
router to identify the current phase.

## Variables

| Key | Value |
|---|---|
| `tracker` | `local` |
| `tracker_ref` | _(empty — local tracker)_ |
| `default_branch` | `main` |
| `branch_pattern` | `feat/<slug>`, `fix/<slug>` |
| `title_format` | `[<slug>] <id>: <title>` (spec: `SPC-<yyyy-mm-dd>`, ticket: `T-<nn>`) |
| `labels` | `pnd-sdd:spec`, `pnd-sdd:ticket`, `pnd-sdd:approved`, `pnd-sdd:plan-approved`, `pnd-sdd:blocked`, `pnd-sdd:ready` |
| `test_commands` | `node check.mjs` |
| `artifact_language` | `vi` |
| `spec_dir` | `docs/features` |
| `ticket_dir` | `docs/features` |
| `plan_dir` | `.pnd-sdd/plans` |

Values come from repo evidence, not guesses: `tracker` is `local` because
`docs/agents/issue-tracker.md` already declares a local-markdown tracker;
`default_branch` is `main` because `README.md` deploys on push to `main`;
`test_commands` is the harness already declared in `AGENTS.md`/`README.md`.

## Storage map — `local`

- One directory per feature: `docs/features/<slug>/`
- Spec: `docs/features/<slug>/spec.md`. Approved = `status: approved` in frontmatter.
- Tickets: `docs/features/<slug>/<slug>-tickets.md`, one section per ticket following `title_format`
  (`## [<slug>] T-01: <title>...`), each carrying spec, `blocked_by`, status, and evidence. Never one file per ticket.
- Close ticket: set status: closed and replace evidence: - with the proving command and result (in `/pnd-sdd-close`).
- Plan: `.pnd-sdd/plans/<slug>-<ticket-id>-plan.md`, gitignored at runtime (committed plan
  proposals that need owner approval are the documented exception — see `.gitignore`).
- No CLI. Files in the repo are the source of truth.

## Notes for this repo

- Legacy tracker: `docs/agents/issue-tracker.md` still describes the older
  `.scratch/<feature>/` convention (one file per ticket, gitignored). For SDD
  work the map above wins; migrating or retiring the legacy convention is an
  owner decision recorded in
  `.pnd-sdd/plans/pnd-sdd-refactor-plan.md`, not done silently here.
- Scratch: `.tmp/` (gitignored) is the SDD scratch destination. `.scratch/`
  stays for `check.mjs` output (`.scratch/check/`) and legacy notes — see
  `AGENTS.md`.
- Learning content is untouched by SDD scaffolding: `LUT/`,
  `LUT/cards.js`, `subjects.js`, `flashcards.html`.
