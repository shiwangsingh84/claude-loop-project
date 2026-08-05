Appendix E

# .claude/loop.md Maintenance Prompt Templates

—

.claude/loop.md defines the default maintenance instruction for a bare /loop. Use it when your project has a standard repeated check that should run without pasting a prompt every time.

A good .claude/loop.md should be safe by default. It should check, summarize, and stop when attention is needed. It should not freely edit files, install packages, commit, push, or deploy.

## E.1 Minimal Maintenance Loop

```
**Project Maintenance Loop**
Run a safe maintenance check.
Inspect Git status.
Run npm run check:full.
Do not edit files.
Do not install dependencies.
Do not commit changes.
Do not push code.
If Git status is clean and npm run check:full passes, report that the project is clean and verified.
If Git status shows changes, list the changed files and stop.
If npm run check:full fails, summarize the failing command and stop.
```

## E.2 Skill-Based Maintenance Loop

```
**Project Maintenance Loop**
Run the default project maintenance workflow.
Use /verify-project if the skill is available.
If /verify-project is not available, run git status and npm run check:full.
Do not edit files during this loop.
Do not commit, push, delete, deploy, or install dependencies.
If verification passes and Git status is clean, report success.
If verification fails, summarize the failure and stop.
If Git status shows changes, list the changed files and stop.
If a human decision is required, stop.
```

## E.3 Deployment-Aware Maintenance Loop

```
**Deployment-Aware Maintenance Loop**
Run a safe project maintenance check.
Inspect Git status.
Run npm run check:full.
If deployment status is relevant to the current session, run /check-deploy or npm run deploy:check.
Do not edit files.
Do not mark deployment ready unless explicitly asked.
Do not push or deploy.
If the project verifies and deployment is ready, summarize both results.
If deployment is pending, report the pending status and continue only if the loop interval is still useful.
If verification fails, stop and summarize the failure.
If Git status shows unexpected changes, stop and list changed files.
```

## E.4 Pull Request Preparation Loop

```
**Pull Request Preparation Loop**
Prepare the branch for human review.
Run npm run pre-pr.
Run npm run check:full.
Inspect Git status.
Do not edit files.
Do not commit.
Do not push.
Do not open a pull request.
If both commands pass and Git status is clean, report that the branch is ready for review.
If verification fails, summarize the failing command and stop.
If Git status is not clean, list the changed files and stop.
If required review is missing, recommend running the reviewer, tester, docs-reviewer, or security-reviewer subagent.
```

## E.5 Cost-Control Maintenance Loop

```
**Cost-Control Maintenance Loop**
Run a cost-aware maintenance check.
Run npm run cost:risk.
Inspect Git status.
Do not edit files.
Do not start subagents.
Do not run broad review unless the cost-risk report supports it.
If the changed file count is high, stop and recommend narrowing scope.
If instruction files are too large, stop and recommend moving repeated procedures into skills.
If risk is low, summarize the result and recommend the next safe action.
```

## E.6 Website Maintenance Loop

```
**Website Maintenance Loop**
Run safe website verification.
Run npm run verify:website.
Run npm run check:full.
Inspect Git status.
Do not edit files.
If both verification commands pass and Git status is clean, report that the website is verified.
If verification fails, summarize the failing command and stop.
If Git status shows changes, list changed files and stop.
Do not polish or refactor unless the user explicitly asks.
```

## E.7 Combined Safe Default Loop

This is the recommended final .claude/loop.md for the book project.

```
**Project Maintenance Loop**
Run a safe project maintenance check for the Claude Loop Workspace.
**Workflow**
Inspect Git status.
Run /verify-project if the skill is available.
If /verify-project is not available, run npm run check:full.
Run npm run cost:risk when the session involves broad review, long loops, or subagents.
Run /check-deploy only when deployment status is relevant to the current session.
**Boundaries**
Do not edit files during the default maintenance loop.
Do not install dependencies.
Do not commit changes.
Do not push code.
Do not delete files.
Do not modify configuration.
Do not deploy.
**Success Condition**
If Git status is clean and verification passes, report that the project is clean and verified.
**Stop Conditions**
Stop if Git status shows uncommitted changes.
Stop if verification fails.
Stop if deployment status fails for a reason other than pending status.
Stop if the next action requires editing files.
Stop if a human decision is required.
**Final Response**
Summarize Git status.
Summarize verification result.
Summarize deployment status only if it was checked.
State the next safest action if attention is needed.
```
