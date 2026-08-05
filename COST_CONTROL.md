**Cost-Control Rules for Claude Code Workflows**

Start every task with a focused scope.

Prefer one clear task per session.

Use /goal only when the completion condition is measurable.

Use /loop only when repeated checking is useful.

Use longer loop intervals when state changes slowly.

Stop loops as soon as they are no longer useful.

Use subagents only when a specialist review is worth the extra work.

Do not ask Claude to read the whole project unless the task requires it.

Prefer npm run check:full over repeated separate commands when full verification is needed.

Prefer focused verification commands when debugging one failure.

Use Git diff and Git status to summarize changes instead of rereading every file.

Clear or restart sessions when the context becomes noisy.

Do not automate expensive review workflows for trivial changes.
