# B.2 Team CLAUDE.md Template

Use this template for a shared project where multiple developers rely on the same Claude Code workflow.

**Project Name**

Team Claude Loop Workspace

**Project Purpose**

This project uses Claude Code to support focused developer workflows. Claude Code may inspect files, suggest changes, edit approved files, run verification commands, and support review workflows. Claude Code must operate inside the project's safety boundaries.

**Team Rules**

Preserve project safety settings.

Do not weaken permissions, hooks, tests, or CI without team approval.

Do not introduce new dependencies without approval.

Do not change deployment behavior without approval.

Do not commit, push, merge, release, or deploy without explicit human approval.

Do not read, edit, print, summarize, or infer secrets.

**Project Structure**

Source code lives in src.

Tests live in tests.

Automation scripts live in scripts.

Claude Code skills live in .claude/skills.

Claude Code subagents live in .claude/agents.

Claude Code hooks live in .claude/hooks.

Claude Code shared settings live in .claude/settings.json.

Private local settings must stay out of Git.

**Required Commands**

Use npm run check:full after source, test, script, hook, skill, agent, or workflow changes.

Use npm run test:hooks after hook changes.

Use npm run cost:risk before broad review or multi-agent workflows.

Use npm run pre-pr before pull request preparation.

Use npm run verify:website after website changes.

**Review Rules**

Review Git diff before final summary.

Use the reviewer subagent for correctness and maintainability review.

Use the tester subagent for test coverage review.

Use the docs-reviewer subagent when documentation changes.

Use the security-reviewer subagent when scripts, hooks, permissions, automation, dependencies, or sensitive paths change.

Required fixes must be addressed before optional improvements.

**Automation Rules**

Use /goal for measurable completion tasks.

Use /loop for temporary session-scoped repeated checks.

Use hooks for deterministic safety checks.

Use CI/CD for shared branch verification.

Use worktrees for parallel Claude Code sessions.

Do not use temporary loops as permanent production monitoring.

**Stop Conditions**

Stop and ask for guidance when the task requires credentials, secrets, billing changes, deployment changes, production access, external integrations, unclear product decisions, or broad architecture changes.

Stop if verification fails after two focused fix attempts.

Stop if a change grows beyond the requested scope.

Stop if a permission, hook, or CI rule must be weakened to continue.

**Final Response Rules**

Summarize what changed.

List changed files.

Report verification commands and results.

Report review findings when review was requested.

State any unresolved risks or required human decisions.
