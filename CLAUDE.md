Project Name

Claude Loop Workspace

Project Purpose

This is a small Vite and Vitest practice project for learning Claude Code loop engineering. Use it as a safe workspace
for building, testing, reviewing, and improving agent workflows.

Project Structure

index.html contains the page entry point.

src/main.js contains the main application rendering logic.

src/styles.css contains the page styling.

tests/main.test.js contains the Vitest test for the homepage output.

SETUP.md contains setup notes for the local environment.

Core Commands

Install dependencies with npm install.

Start the local development server with npm run dev.

Run tests with npm run test.

Create a production build with npm run build.

Run full verification with npm run check.

Coding Rules

Keep the project simple and readable.

Prefer small changes over large rewrites.

Do not add new dependencies unless the task clearly requires them.

Do not rename files unless the task explicitly asks for it.

Keep exported functions easy to test.

Use plain JavaScript modules.

Keep CSS readable and avoid unnecessary complexity.

Testing Rules

Run npm run check after any code or style change.

If npm run check fails, inspect the error before making another change.

Do not claim a task is complete until the relevant verification command has passed or the blocker has been clearly
explained.

Git Workflow Rules

Inspect git status before making changes.

Keep changes focused on the requested task.

Do not commit unless the user asks for a commit.

Before summarizing work, inspect the final diff or status.

Claude Code Workflow Rules

Start by understanding the relevant files before editing.

When the user asks for inspection, summary, review, or explanation only, do not edit files unless the user explicitly
asks for changes.

Explain the plan briefly before making multi-file changes.

After editing, run the project verification command when appropriate.

Summarize what changed, what was verified, and what still needs attention.

Automation Safety Rules

Before installing dependencies, explain why the dependency is needed and wait for approval.

Before deleting files, list the files and explain why each one should be removed.

Before committing, show the Git status summary and wait for approval.

Never push to a remote repository unless the user explicitly asks for a push in the current session.

Stop and ask for guidance if a task requires credentials, secrets, billing changes, deployment changes, or access to
private systems.

Stop and ask for guidance if the requested work would require changing files outside the task scope.

Website Verification Rules  
Use npm run verify:website when validating website changes.  
Use npm run check:full when validating the full local project workflow.  
Do not claim website work is complete until the relevant verification command passes or the blocker is clearly
explained.  
After website changes, summarize the changed files, the verification command used, and the result.

Debugging Rules 
For debugging work, follow DEBUGGING_WORKFLOW.md. Always reproduce the failure before fixing it when a
reproduction command is available. Do not weaken tests to make them pass unless the test is proven wrong. Use npm run
check:full before claiming debugging work is complete. Run the full check. npm run check:full