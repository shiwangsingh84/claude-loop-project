## Subagent Workflows

Use the reviewer subagent for correctness, scope, and maintainability review.

Use the tester subagent for test coverage and verification review.

Use the docs-reviewer subagent for documentation accuracy.

Use the security-reviewer subagent for unsafe commands, secrets, permissions, hooks, and automation risk.

Use PRE_PR_REVIEW.md before opening a pull request.

Use WORKTREES.md when running multiple Claude Code sessions in parallel.

Run verification.

```
npm run check:full
```
