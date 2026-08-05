Appendix D

# /loop Prompt Templates for PR Checks, Website Builds, Deployments, and Maintenance

—

/loop is for repeated checks inside an active Claude Code session. Use it when repetition matters. Do not use it as
permanent monitoring. Do not use it for vague improvement loops.

A strong loop prompt says what to check, how often to check it, what to do on success, what to do on failure, and when
to stop.

## D.1 Safe Maintenance Loop

```
/loop 10m Run git status and npm run check:full. Do not edit files. If Git status is clean and verification passes, report that the project is clean and verified. If Git status shows changes, list the changed files and stop. If verification fails, summarize the failing command and stop.
```

## D.2 Project Verification Loop

```
/loop 5m /verify-project
```

Use this when the /verify-project skill exists. The loop stays short because the skill carries the full verification
procedure.

## D.3 Pull Request Check Loop

```
/loop 5m Run npm run pre-pr and npm run check:full. Do not edit files. If both commands pass and Git status is clean, report that the branch is ready for review. If either command fails, summarize the failure and stop. If Git status shows unexpected changes, stop and list the changed files.
```

## D.4 Pull Request Review Reminder Loop

```
/loop 15m Use /review-work to review uncommitted changes. Do not edit files. If the diff is empty, report that there is nothing to review. If required fixes are found, stop and summarize them. If only optional improvements are found, summarize them and continue only if another review pass is useful.
```

## D.5 Website Build Watch Loop

```
/loop 5m Run npm run verify:website. Do not edit files. If verification passes, report success and summarize Git status. If verification fails, summarize the failing command and stop. Do not attempt fixes inside this loop.
```

## D.6 Website Polish Loop

```
/loop 8m Review WEBSITE_REVIEW.md and the current website files. Make at most one small improvement per pass only if the improvement is clearly supported by the checklist. Do not add dependencies. After any edit, run npm run check:full and npm run verify:website. Stop if verification fails, if Git shows unexpected files, or if no clearly useful improvement remains.
```

## D.7 Local Deployment Status Loop

```
/loop 3m /check-deploy
```

Use this when the /check-deploy skill exists. It checks the local deployment status script and verifies the project when
the deployment is ready.

Without the skill, use:

```
/loop 3m Run npm run deploy:check. Do not edit files. If deployment is pending, report the current status and wait for the next loop. If deployment is ready, run npm run check:full, summarize both results, and stop. If the command fails for a reason other than pending status, stop and explain the blocker.
```

## D.8 Self-Paced Deployment Loop

```
/loop Check deployment status with npm run deploy:check. Do not edit files. If deployment is pending, choose a reasonable next check interval and explain why. If deployment is ready, run npm run check:full, summarize the result, and stop. If the command fails for a reason other than pending status, stop.
```

## D.9 Debugging Loop

```
/loop 4m Follow prompts/debug-loop.txt for the current failure. Make at most one focused fix per pass. Stop if the same failure remains after two focused attempts, if a new unrelated failure appears, or if a human decision is required. Do not commit.
```

## D.10 Cost-Aware Loop

```
/loop 15m Run npm run cost:risk and git status. Do not edit files. If the cost-risk report warns about broad scope, stop and summarize the warning. If the project is clean and risk is low, report status and continue only if another check is useful.
```

## D.11 CI Watch Loop

```
/loop 5m Check the current branch status and summarize whether local verification is ready for CI. Run npm run pre-pr and npm run check:full. Do not edit files. Stop if verification fails, if Git status is not clean, or if a human decision is required before opening a pull request.
```

## D.12 Loop Prompts to Avoid

Avoid this:

```
/loop 1m Keep improving the project until it is perfect.
```

Avoid this:

```
/loop 1m Fix anything that looks wrong and commit it.
```

Avoid this:

```
/loop 1m Run every possible check forever.
```

Use a bounded version:

```
/loop 10m Run npm run check:full and git status. Do not edit files. Stop if verification fails, Git status changes, or human review is needed.
```
