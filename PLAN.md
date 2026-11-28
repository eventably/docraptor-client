# docraptor-client — Backlog plan

As of 2026-11-28. Tier 6. Tracker: GitHub eventably/docraptor-client.
Sources read: 2 open issues, 1 open PR, memory `backlog/github/eventably__docraptor-client.md`,
no Jira, local origin/develop@806882a (2026-11-22, v1.2.0 bump; last fetch 2026-11-22).
Not checked: whether PR #68 has a `/pr-review` verdict, response headers for the nodejsscan rules.

## Goal

v1.2.0 is on main. `npm run security:semgrep` and `npm run security:osv` both exit 0.

## Definition of Done

- [ ] PR #68 (Release v1.2.0) merged to main by Karl, tag `v1.2.0` and GitHub release exist.
- [ ] #66 closed: `npm run security:semgrep` exits 0 with no blanket rule disables.
- [ ] #65 closed: `npm run security:osv` exits 0; `npm ls axe-core` resolves to the empty stub.
- [ ] `npm run check:all` passes under Node 24 on develop.
- [ ] Each PR has a `/pr-review` verdict recorded at its head before merge.

Nothing outside this list is required for Done.

## Current state

- measured: PR #68 is develop→main, MERGEABLE, no review decision. No deploy on merge (PR body).
- measured: local develop is 2 commits ahead of origin/develop: 5accd27 (merge) and 9e00fb2
  (pins Dependency-Check action). These are unpushed commits in Karl's main checkout.
- measured: local branch `chore/npm-visibility-lockdown` is unmerged. Not audited.

## Finish first: existing work

1. PR #68: run `/pr-review`, then Karl merges and tags. Release approval is Karl's.

- WIP rule: no new PR opens while #68 is open, except #66/#65 work based on develop.

## Work items (in order)

### Milestone 1 — release

- PR #68 Release v1.2.0. Done when: main contains 806882a and tag `v1.2.0` exists.
  - Verify: `git log origin/main --oneline -1`; `gh release view v1.2.0`. Size: S. Depends on: none.

### Milestone 2 — scanners green

- #66a Pin 25 action tags to release SHAs, tag in a trailing comment.
  - Done when: `github-actions-mutable-action-tag` count is 0. Verify: `npm run security:semgrep`.
  - Size: S. Depends on: Decision 1.
- #66b Check 8 nodejsscan findings on `index.js` against real headers; fix or add a reasoned `nosemgrep`.
  - Done when: semgrep exits 0. Verify: `npm run security:semgrep`. Size: S. Depends on: #66a.
- #65 Clear dev advisories: `pm2@7`, `eslint-plugin-sonarjs@4`, katex override ≥0.18.2.
  - Done when: osv exits 0 and gate green. Verify: `npm run security:osv && npm run check:all`.
  - Size: M. Depends on: none.

## Close or defer (not in this plan)

- None.

## Decisions needed from Karl

1. Unpushed 9e00fb2 in your main checkout pins one action #66 also pins. Recommended: push it as
   the first #66 PR, so the work is not duplicated. Blocks #66a.

## Guardrails against drift

- New issues filed after 2026-11-28 do not enter this plan unless they block a Done line.
- No refactors, upgrades or "while I'm here" changes beyond the listed items.
- Each PR maps to one listed item and says "Closes #N" or "Part of #N".
- Change this plan only by editing it with a dated Change log line stating why.
- Stop condition: when every Done line is checked, stop and report.
- Keep the `@pm2/agent` 2.0.4 hold unless pm2@7 removes the need; say which in the PR.
- No API change: `/pdf` ids and the 400 error body stay as ADR 0002 pins them.

## Risks

- hypothesis: nodejsscan helmet rules are false positives. Mitigation: verify headers with curl first.
- hypothesis: sonarjs@4 renames rules. Mitigation: update `eslint.config.mjs` in the same PR.
- measured: a fresh worktree needs `mkdir logs` or tests ENOENT. Mitigation: create it first.

## Change log

- 2026-11-28: Created from the backlog (2 issues, 1 PR, no Jira).
