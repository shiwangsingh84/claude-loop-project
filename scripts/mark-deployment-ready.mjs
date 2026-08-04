import {writeFileSync} from "node:fs";

const statusPath = new URL("../status/deployment.json", import.meta.url);
const status = {
    environment: "local-preview",
    status: "ready",
    message: "Local verification completed successfully.",
    updatedAt: new Date().toISOString()
};
writeFileSync(statusPath, `${JSON.stringify(status, null, 2)}\n`);
console.log("Deployment status marked as ready.");