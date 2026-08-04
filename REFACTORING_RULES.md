Refactoring Rules 
A refactor must preserve intended behavior. 
Before refactoring, inspect the current tests and the target files. 
During refactoring, keep the change focused on one responsibility. Do not add dependencies during a refactor. 
Do not change visible text unless the task explicitly asks for content changes. Do not rename files unless the task explicitly allows it. 
After refactoring, run npm run check:full. The refactor is complete only when tests, accessibility checks, file size checks, lint, typecheck, and build all pass. 
If behavior needs to change, stop and ask whether the task is still a refactor. Commit the new safety assets.