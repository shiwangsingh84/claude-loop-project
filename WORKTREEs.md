**Worktree Workflow**

Use Git worktrees for parallel Claude Code sessions.

Start only from a clean main worktree.

Run npm run preflight before creating a worktree.

Create one worktree per focused task.

Use a separate branch for each worktree.

Run npm install inside each new worktree before verification.

Run npm run check:full inside each worktree before accepting changes.

Commit accepted work inside the worktree.

Merge completed branches back into the main worktree only after review.

Run npm run check:full again after merging.

Remove completed worktrees after merge or rejection.

Do not run multiple Claude Code sessions that edit the same working directory.
