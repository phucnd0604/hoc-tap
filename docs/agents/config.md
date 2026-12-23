# pnd-sdd configuration

Per-repo configuration for the `pnd-sdd` suite. Mode is **SDD** while this
file is present. Read it before doing anything, then use the `pnd-sdd`
router to identify the current phase.

## Variables

| Key | Value |
|---|---|
| `tracker` | `github` |
| `tracker_ref` | `phucnd0604/hoc-tap` |
| `default_branch` | `main` |
| `branch_pattern` | `feat/<slug>`, `fix/<slug>` |
| `title_format` | `[<slug>] <id>: <title>` (spec: `SPC-<yyyy-mm-dd>`, ticket: `T-<nn>`) |
| `labels` | `pnd-sdd:spec`, `pnd-sdd:ticket`, `pnd-sdd:approved`, `pnd-sdd:plan-approved`, `pnd-sdd:blocked`, `pnd-sdd:ready` |
| `test_commands` | `node check.mjs` |
| `artifact_language` | `vi` |
| `spec_dir` | _(empty — GitHub Issues)_ |
| `ticket_dir` | _(empty — GitHub Issues)_ |
| `plan_dir` | `.pnd-sdd/plans` |

Values come from repo evidence, not guesses: `tracker`/`tracker_ref` are
`github` / `phucnd0604/hoc-tap` by owner decision (2026-12-22), verified
with `gh repo view phucnd0604/hoc-tap` (default branch `main`, issues
enabled, `gh auth status` logged in as `phucnd0604`);
`default_branch` is `main` because `README.md` deploys on push to `main`;
`test_commands` is the harness already declared in `AGENTS.md`/`README.md`.
Only the tracker keys changed from the first scaffolding commit; every
other key above is unchanged.

## Storage map — `github`

- Spec: one GitHub Issue with label `pnd-sdd:spec`, titled per `title_format` (`[<slug>] SPC-<yyyy-mm-dd>: <title>`). Never copy into `docs/features/`.
- Spec approval: add label `pnd-sdd:approved` and comment 'approved by <user>'.
- Ticket: Issue with label `pnd-sdd:ticket`; body carries 'spec: [<slug>: SPC-<yyyy-mm-dd> (#<n>)](<url>)' and 'blocked_by: [<slug>: T-<nn> (#<n>)](<url>), ...' (or 'blocked_by: none'). Never bare '#<n>'.
- A blocker is open while its issue is not closed.
- Create ticket: `gh issue create --repo phucnd0604/hoc-tap --label pnd-sdd:ticket --title '<title_format>' --body-file -` (default '[<slug>] <id>: <title>')
- Plan: write local `.pnd-sdd/plans/<slug>-<ticket-id>-plan.md` and post the plan content as a comment on the ticket; approval = label `pnd-sdd:plan-approved` + comment 'plan approved by <user>'.
- Close ticket: `gh issue close <n> --comment '<evidence>'` — evidence inlines command, exit code, result, and commit; never a path to `.pnd-sdd/plans/` or `.tmp/`.

## Notes for this repo

- Legacy tracker (retired): the older `.scratch/<feature>/`
  local-markdown convention (one file per ticket, gitignored) was
  retired by owner decision 2026-12-22; its tracker doc is removed and
  GitHub Issues are the only tracker. The spec of record is GitHub
  issue #1 (`pnd-sdd:spec` + `pnd-sdd:approved`); no spec copy is kept
  in `docs/features/`. Ticket issues: #2 (T-01), #3 (T-02), #4 (T-03),
  #5 (T-04). The T-04 module-boundaries assessment is recorded in full
  as an evidence comment on issue #5, not as a committed file.
- Scratch: `.tmp/` (gitignored) is the SDD scratch destination; on this
  GitHub backend nothing under `.tmp/` is ever linked from an issue,
  comment, or PR body. `.scratch/` stays for `check.mjs` output
  (`.scratch/check/`) and legacy notes — see `AGENTS.md`.
- Plans live only in local `.pnd-sdd/plans/` (fully gitignored, never
  committed); plan content is posted as a comment on its ticket.
  Verify/review records likewise stay local; close evidence is inlined
  on the issues.
- Learning content is untouched by SDD scaffolding: `LUT/`,
  `LUT/cards.js`, `subjects.js`, `flashcards.html`.
