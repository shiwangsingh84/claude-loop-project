Loop Workflow Notes

This project uses Claude Code loops only for safe session-scoped checks.

Recommended loop checks include npm run check, git status, and npm run deploy:check.

Loops should not install dependencies, commit changes, push code, delete files, or modify secret files.

A loop should stop when verification fails, Git status shows unexpected changes, a new dependency is needed, or a human decision is required.

Use npm run preflight before starting a loop.

Use durable automation outside Claude Code when a task must run beyond the current session.
