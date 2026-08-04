Project Maintenance Loop 
Run a safe project maintenance check. 
Inspect Git status. 
Run npm run check:full. 
Do not edit files during the maintenance check. 
If Git status is clean and npm run check:full passes, report that the project is clean and verified. 
If Git status shows changes, list the changed files and stop. 
If npm run check:full fails, summarize the failing command and stop. 
Do not install dependencies, commit changes, push code, delete files, or modify configuration. 
Run verification. 
npm run check:full