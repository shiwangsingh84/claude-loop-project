Appendix F

# Skill Templates for Testing, Debugging, Code Review, Documentation, and Release Workflows

—

A Claude Code skill is a reusable procedure stored as a SKILL.md file. Use skills when a prompt becomes a repeated workflow.

Project skills live here:

```
.claude/skills
```

A skill folder looks like this:

```
.claude/skills/fix-issue/SKILL.md
```

The folder name becomes the slash command:

```
/fix-issue
```

## F.1 Fix Issue Skill

Create:

```
.claude/skills/fix-issue/SKILL.md
```

Use:

```
---
description: Fixes a focused bug, failing test, or small project issue by reproducing the problem before changing code.
---
**Purpose**
Use this skill when the user asks Claude Code to fix a bug, repair a failing check, or resolve a small issue in this project.
**Required Workflow**
Start by reproducing the problem with the smallest relevant command.
Read the failure output before editing files.
Inspect the relevant source files and tests.
Identify the likely root cause.
Make the smallest safe change that addresses the root cause.
Do not weaken tests unless the test is clearly incorrect.
Do not add dependencies unless the user approves.
Run the focused verification command after the fix.
Run npm run check:full before claiming completion.
Inspect Git status before the final summary.
**Stop Conditions**
Stop and ask for guidance if the expected behavior is unclear.
Stop if the same failure remains after two focused fix attempts.
Stop if the fix requires a product decision.
Stop if the fix requires editing files outside the issue scope.
**Final Response**
Explain the root cause.
List the changed files.
Report the verification commands and results.
Mention anything that still needs human review.
```

## F.2 Verify Project Skill

Create:

```
.claude/skills/verify-project/SKILL.md
```

Use:

```
---
description: Runs the project's verification workflow and summarizes lint, typecheck, test, accessibility, hook, size, and build results.
---
**Purpose**
Use this skill when the user asks Claude Code to verify the project, check whether the website still works, or confirm that recent changes are safe.
**Required Workflow**
Inspect Git status.
Run npm run check:full.
If npm run check:full passes, summarize the successful verification.
If npm run check:full fails, identify which command failed and summarize the most useful error output.
Do not edit files during verification unless the user explicitly asks for fixes.
Do not commit changes.
**Final Response**
Report whether verification passed or failed.
List the command that was run.
Summarize Git status.
If verification failed, recommend the next safest debugging step.
```

## F.3 Review Work Skill

Create:

```
.claude/skills/review-work/SKILL.md
```

Use:

```
---
description: Reviews uncommitted project changes for correctness, scope, tests, accessibility, maintainability, and risk.
---
**Purpose**
Use this skill when the user asks for a review of uncommitted changes, a pre-commit review, or a final check before accepting Claude Code work.
**Required Workflow**
Inspect Git status.
Inspect the current diff.
Compare the changes with the requested task.
Check whether the change stayed within expected scope.
Check whether tests or documentation should be updated.
Check whether website changes require accessibility verification.
Check whether scripts, hooks, permissions, or automation rules changed.
Do not edit files unless the user asks for fixes.
**Review Standards**
Focus on correctness, broken behavior, missing verification, risky changes, unclear code, and scope creep.
Do not spend time on personal style preferences unless they conflict with project rules.
Do not approve work only because tests pass.
**Final Response**
Give a clear review decision.
List required fixes first.
List optional improvements after required fixes.
Mention the verification command that should be run before accepting the work.
If the diff is empty, say there are no uncommitted changes to review.
```

## F.4 Documentation Review Skill

Create:

```
.claude/skills/docs-check/SKILL.md
```

Use:

```
---
description: Reviews documentation for accuracy against current project commands, files, workflows, and Claude Code configuration.
---
**Purpose**
Use this skill when documentation, setup instructions, workflow files, or command references have changed.
**Required Workflow**
Inspect relevant documentation files.
Inspect package.json when commands are mentioned.
Inspect CLAUDE.md when project rules are mentioned.
Inspect WORKFLOW_MAP.md when workflow structure is mentioned.
Inspect HOOKS.md when hook behavior is mentioned.
Inspect PRE_PR_REVIEW.md when pull request workflow is mentioned.
Check whether documentation matches actual files and commands.
Do not change application behavior.
**Documentation Standards**
Documentation must be accurate.
Documentation must be practical.
Documentation must not invent commands.
Documentation must not include raw external links inside manuscript-style project docs.
Documentation must not promise behavior the project does not support.
**Final Response**
State whether documentation is accurate.
List inaccurate or outdated sections.
Suggest exact fixes.
Mention any command that should be verified.
```

## F.5 Deployment Check Skill

Create:

```
.claude/skills/check-deploy/SKILL.md
```

Use:

```
---
description: Checks local deployment status and verifies the project when deployment is ready.
---
**Purpose**
Use this skill when the user asks Claude Code to check deployment status, monitor local preview readiness, or confirm whether the simulated deployment is ready.
**Required Workflow**
Run npm run deploy:check.
If deployment is pending, report the current status and do not edit files.
If deployment is ready, run npm run check:full.
If npm run check:full passes, report that deployment is ready and the project is verified.
If any command fails for a reason other than pending deployment status, stop and explain the blocker.
**Boundaries**
Do not edit deployment status files unless the user explicitly asks.
Do not mark deployment ready unless the user explicitly asks.
Do not push code.
Do not deploy to external infrastructure.
**Final Response**
Report deployment status.
Report project verification result when applicable.
Summarize any required human action.
```

## F.6 Release Readiness Skill

Create:

```
.claude/skills/release-check/SKILL.md
```

Use:

```
---
description: Checks whether the project branch is ready for human-approved release or pull request preparation.
---
**Purpose**
Use this skill before opening a pull request, merge request, release branch, or deployment review.
**Required Workflow**
Run npm run pre-pr.
Run npm run check:full.
Inspect Git status.
Inspect recent commits.
Use the reviewer subagent if code changed.
Use the tester subagent if behavior changed.
Use the docs-reviewer subagent if documentation changed.
Use the security-reviewer subagent if scripts, hooks, permissions, dependencies, or automation changed.
Do not push.
Do not deploy.
Do not open a pull request unless explicitly approved.
**Final Response**
State whether the branch is ready for human review.
List required fixes.
List optional improvements.
Report verification commands and results.
State what human approval is required next.
```

## F.7 Skill Writing Rules

A skill should do one job.

A skill should have a clear description.

A skill should include stop conditions.

A skill should say whether editing is allowed.

A skill should require verification when it changes code.

A skill should not duplicate large parts of CLAUDE.md.

A skill should not contain secrets.

A skill should not silently weaken project safety.
