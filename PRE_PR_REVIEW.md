**Pre-PR Review Workflow**

Run this workflow before opening a pull request.

Start from the branch that contains the proposed change.

Run npm run check:full.

Inspect Git status.

Inspect Git diff.

Use the reviewer subagent to review correctness, scope, and maintainability.

Use the tester subagent to review test coverage and verification results.

Use the docs-reviewer subagent when documentation, commands, workflows, or project instructions changed.

Use the security-reviewer subagent when scripts, hooks, permissions, automation, dependencies, or sensitive paths changed.

Fix required issues before opening the pull request.

Run npm run check:full again after fixes.
