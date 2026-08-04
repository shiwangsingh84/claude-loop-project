import {readFileSync} from "node:fs";

const statusPath = new URL("../status/deployment.json", import.meta.url);

function fail(message) {
    console.error(message);
    process.exit(1);
}

let data;
try {
    data = JSON.parse(readFileSync(statusPath, "utf8"));
} catch (error) {
    fail("Deployment status could not be read.");
}
console.log(`Environment: ${data.environment}`);
console.log(`Status: ${data.status}`);
console.log(`Message: ${data.message}`);
console.log(`Updated: ${data.updatedAt ?? "not recorded"}`);
if (data.status !== "ready") {
    fail("Deployment is not ready yet.");
}
console.log("Deployment is ready.");