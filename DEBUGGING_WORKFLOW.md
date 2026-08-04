Debugging Workflow 
Use this workflow when fixing test failures, broken builds, lint failures, typecheck failures, or
reported bugs. Start by reproducing the failure with the smallest relevant command. Read the failure output before
editing files. Identify the likely root cause from the failure, relevant source files, and recent Git diff. Make the
smallest safe change that addresses the root cause. Do not weaken tests unless the test is clearly incorrect. Do not add
dependencies unless the user approves. Run the smallest relevant verification command after the fix. Run npm run check:
full before claiming the task is complete. Inspect Git status and summarize changed files. Stop and ask for guidance if
the expected behavior is unclear, the fix requires a product decision, or the same failure remains after two focused
attempts.