Appendix C

# /goal Condition Templates for Features, Tests, Refactors, and Documentation

—

/goal is for condition-driven work. Use it when the task has a clear finish line and Claude Code should continue until that condition is met or a stop condition is reached.

A strong goal contains the result, evidence, constraints, and stop conditions.

## C.1 Feature Build Goal Template

```
/goal Build the requested feature in the existing project structure. The task is complete when the feature works as described, related tests are added or updated, npm run check:full passes, and the final response includes changed files, verification results, and any remaining risks. Do not add dependencies, rename files, change unrelated behavior, commit, push, or deploy unless explicitly approved. Stop and ask for guidance if the task requires a product decision, new dependency, external service, credential, deployment action, or files outside the requested scope.
```

Use it like this:

```
/goal Add a trust section to the homepage explaining goals, loops, hooks, subagents, CI checks, and human review gates. Keep content in src/content/siteContent.js, rendering in src/components/homePage.js, styles in src/styles.css, and tests in tests. The task is complete when npm run check:full and npm run verify:website pass and the final response lists changed files and Git status.
```

## C.2 Bug Fix Goal Template

```
/goal Fix the reported bug by reproducing the failure first. The task is complete when the failure is reproduced, the root cause is identified, the smallest safe fix is applied, npm run check:full passes, and the final response explains the root cause, changed files, and verification result. Do not weaken tests unless the test is clearly incorrect. Stop and ask for guidance if expected behavior is unclear or the same failure remains after two focused attempts.
```

Use it like this:

```
/goal Fix the failing escapeHtml test. Reproduce the failure with npm run test, update only the relevant utility or test if the test is proven wrong, run npm run check:full, and summarize the root cause and changed files.
```

## C.3 Test Repair Goal Template

```
/goal Repair the failing test workflow without hiding the real failure. The task is complete when the failing command has been reproduced, the correct source or test change has been made, npm run test passes, npm run check:full passes, and the final response explains whether the issue was source behavior, test setup, or outdated expectation. Stop if the intended behavior is unclear.
```

## C.4 Refactor Goal Template

```
/goal Refactor the target code for readability and maintainability without changing visible behavior. Follow REFACTORING_RULES.md. The task is complete when the refactor is focused, no new dependency is added, npm run check:full passes, file size limits pass, and the final response explains what changed and why behavior should remain the same. Stop if the task requires changing behavior, renaming files, or broad architecture changes.
```

## C.5 Documentation Goal Template

```
/goal Update project documentation so it matches the current commands, files, and workflow behavior. Do not change application behavior. The task is complete when the documentation is accurate, npm run check:full passes, and the final response lists updated documentation files and any commands verified. Stop if documentation requires a product decision or promises behavior the project does not support.
```

## C.6 Hook Fix Goal Template

```
/goal Fix the Claude Code hook configuration or hook script issue. The task is complete when the failure is reproduced with npm run test:hooks or a direct hook payload, the smallest safe fix is applied, npm run test:hooks passes, npm run check:full passes, and the final response lists changed hook files and verification results. Do not weaken safety hooks without explicit approval.
```

## C.7 Skill Improvement Goal Template

```
/goal Improve the specified Claude Code skill so it is clearer, safer, and easier to reuse. Keep the skill focused on one workflow. The task is complete when the SKILL.md file has a clear purpose, workflow, boundaries, stop conditions, and final response rules, npm run check:full passes, and the final response summarizes the change. Do not duplicate large skill instructions in CLAUDE.md.
```

## C.8 Subagent Review Goal Template

```
/goal Improve or create the specified subagent for a focused review role. The task is complete when the agent file includes a clear name, description, role, workflow, standards, boundaries, and output format. Run npm run check:full and summarize changed files. Stop if the agent needs broad permissions that are not justified by its role.
```

## C.9 CI/CD Goal Template

```
/goal Add or update CI/CD verification for this project. The task is complete when the workflow runs npm run check:full on pull requests or merge requests, uses a supported Node.js version, avoids unnecessary write permissions, and the final response explains the workflow trigger, job steps, and changed files. Do not add deployment steps unless explicitly approved.
```

## C.10 Weak Goals to Avoid

Do not use this:

```
/goal Make the project better.
```

Do not use this:

```
/goal Fix everything.
```

Do not use this:

```
/goal Keep working until it is perfect.
```

Use this instead:

```
/goal Complete the requested change, keep the scope limited to the relevant files, run npm run check:full, summarize changed files, and stop if a product decision, dependency, secret, deployment action, or broader redesign is required.
```
