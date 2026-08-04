import {execSync} from "node:child_process";

function run(label, command) {
    console.log(`Running ${label}`);
    execSync(command, {stdio: "inherit"});
}

try {
    run("functional and accessibility tests", "npm run test");
    run("accessibility test suite", "npm run test:a11y");
    run("production build", "npm run build");
    console.log("Website verification passed.");
} catch (error) {
    console.error("Website verification failed.");
    process.exit(1);
}