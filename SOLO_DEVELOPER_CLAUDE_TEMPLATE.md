**Project Name**

Claude Loop Workspace

**Project Purpose**

This project is a small website and workflow practice environment for Claude Code loop engineering. It is used to practice project memory, goals, loops, skills, hooks, subagents, tests, review gates, and CI verification.

**Project Structure**

Application source files live in src.

Reusable content lives in src/content.

Rendering components live in src/components.

Utility functions live in src/utils.

Tests live in tests.

Claude Code project configuration lives in .claude.

Reusable prompts live in prompts.

Project workflow documentation lives in Markdown files at the project root.

**Core Commands**

Use npm install to install dependencies.

Use npm run dev to start the local development server.

Use npm run lint to check JavaScript quality rules.

Use npm run typecheck to run type checking against JavaScript files.

Use npm run test to run functional tests.

Use npm run test:a11y to run accessibility tests.

Use npm run test:hooks to test Claude Code hook scripts.

Use npm run check:size to check file size limits.

Use npm run check:full as the main verification command after code changes.

Use npm run verify:website for website verification.

Use npm run preflight before starting automation.

Use npm run pre-pr before pull request preparation.

Use npm run cost:risk before broad review, long loops, or multi-agent workflows.

**Coding Rules**

Keep changes focused.

Prefer simple code over clever code.

Do not add dependencies unless the user approves.

Do not rename files unless the task requires it.

Do not change visible text during a refactor unless the task asks for content changes.

Keep source files within the project's file size limits.

Escape user-facing content when rendering HTML strings.

**Testing Rules**

Reproduce bugs before fixing them when a reproduction is available.

Do not weaken tests just to make them pass.

Add or update tests when behavior changes.

Run npm run check:full before claiming code work is complete.

For website changes, include accessibility verification.

**Git Workflow Rules**

Inspect git status before editing when the task may affect multiple files.

Inspect git diff before final summary.

Do not commit unless the user explicitly asks.

Do not push unless the user explicitly asks in the current session.

Do not deploy unless the user explicitly asks in the current session.

**Claude Code Workflow Rules**

Use plan mode for complex or multi-file tasks.

Use /goal only when the completion condition is measurable.

Use /loop only when repeated checking is useful.

Use skills for reusable procedures.

Use subagents for specialist review.

Use hooks and permissions for deterministic safety boundaries.

Stop and ask for guidance if the task requires secrets, credentials, billing changes, external deployment, product decisions, or files outside the requested scope.

**Reusable Workflows**

Use /fix-issue for focused bug fixes.

Use /review-work for uncommitted change review.

Use /verify-project for full project verification.

Use /check-deploy for local deployment status checks.

Use .claude/loop.md for default maintenance loops.

Use DEBUGGING_WORKFLOW.md for detailed debugging rules.

Use REFACTORING_RULES.md for refactoring boundaries.

Use WEBSITE_REVIEW.md for website polish checks.

Use HOOKS.md before changing hook behavior.

Use WORKTREES.md before running parallel Claude Code sessions.

Use PRE_PR_REVIEW.md before opening a pull request.
