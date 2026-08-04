import {execSync} from "node:child_process";

function run(command) {
    return execSync(command, {encoding: "utf8", stdio: ["ignore", "pipe", "pipe"]}).trim();
}

function fail(message) {
    console.error(message);
    process.exit(1);
}

let status = "";
try {
    status = run("git status --porcelain");
} catch (error) {
    fail("Git status could not be checked. Make sure this project is a Git repository.");
}
if (status.length > 0) {
    fail("Working tree is not clean. Commit, stash, or review changes before starting risky automation.");
}
try {
    run("npm run check");
} catch (error) {
    fail("Project verification failed. Fix npm run check before starting automation.");
}
console.log("Preflight passed. The project is clean and verified.");