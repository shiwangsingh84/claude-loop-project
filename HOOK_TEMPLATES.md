Appendix G

# Hook Templates for Formatting, Safety Checks, Command Blocking, and Notifications

—

Hooks run deterministic rules at Claude Code lifecycle events. Use hooks when a rule must run automatically.

Project hook scripts live here:

```
.claude/hooks
```

Project hook configuration usually lives in:

```
.claude/settings.json
```

## G.1 Post-Edit Verification Reminder Hook

Create:

```
.claude/hooks/post-edit-reminder.mjs
```

Use:

```js
import { readFileSync } from "node:fs";
function readHookInput() {
  try {
    const raw = readFileSync(0, "utf8").trim();
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
function getFilePath(input) {
  return (
    input.tool_input?.file_path ||
    input.tool_input?.path ||
    input.tool_input?.filename ||
    ""
  );
}
function isProjectFile(filePath) {
  return (
    filePath.startsWith("src/") ||
    filePath.startsWith("tests/") ||
    filePath.startsWith("scripts/") ||
    filePath === "package.json" ||
    filePath === "eslint.config.js" ||
    filePath === "tsconfig.json"
  );
}
const input = readHookInput();
const filePath = getFilePath(input);
if (!filePath || !isProjectFile(filePath)) {
  process.exit(0);
}
console.log(
  JSON.stringify({
    systemMessage: [
      "A project file was changed.",
      `Changed file: ${filePath}`,
      "Before claiming completion, run npm run check:full or explain why it was not run."
    ].join("\n")
  })
);
```

Register it:

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "node .claude/hooks/post-edit-reminder.mjs"
          }
        ]
      }
    ]
  }
}
```

## G.2 Risky Bash Command Blocker Hook

Create:

```
.claude/hooks/block-risky-bash.mjs
```

Use:

```js
import { readFileSync } from "node:fs";
function readHookInput() {
  try {
    const raw = readFileSync(0, "utf8").trim();
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
function deny(reason) {
  console.log(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "deny",
        permissionDecisionReason: reason
      }
    })
  );
  process.exit(0);
}
const input = readHookInput();
const command = String(input.tool_input?.command || "").trim();
if (!command) {
  process.exit(0);
}
const blockedPatterns = [
  {
    pattern: /\brm\s+-rf\b/,
    reason: "Recursive forced deletion is blocked in this project."
  },
  {
    pattern: /\brm\s+-r\b/,
    reason: "Recursive deletion is blocked in this project."
  },
  {
    pattern: /\bsudo\b/,
    reason: "Elevated shell commands are blocked in this project."
  },
  {
    pattern: /\bgit\s+push\b/,
    reason: "Pushing code is blocked from Claude Code automation."
  },
  {
    pattern: /\bchmod\b/,
    reason: "Permission changes are blocked in this project."
  },
  {
    pattern: /\bchown\b/,
    reason: "Ownership changes are blocked in this project."
  },
  {
    pattern: /\bcurl\b/,
    reason: "Direct network fetch commands are blocked in this project."
  },
  {
    pattern: /\bwget\b/,
    reason: "Direct network fetch commands are blocked in this project."
  }
];
for (const rule of blockedPatterns) {
  if (rule.pattern.test(command)) {
    deny(rule.reason);
  }
}
process.exit(0);
```

Register it:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "node .claude/hooks/block-risky-bash.mjs"
          }
        ]
      }
    ]
  }
}
```

## G.3 Sensitive File Protection Hook

Create:

```
.claude/hooks/protect-sensitive-files.mjs
```

Use:

```js
import { readFileSync } from "node:fs";
function readHookInput() {
  try {
    const raw = readFileSync(0, "utf8").trim();
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
function deny(reason) {
  console.log(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "deny",
        permissionDecisionReason: reason
      }
    })
  );
  process.exit(0);
}
function getTargetPath(input) {
  return (
    input.tool_input?.file_path ||
    input.tool_input?.path ||
    input.tool_input?.filename ||
    ""
  );
}
function normalizePath(value) {
  return String(value).replaceAll("\\", "/");
}
const input = readHookInput();
const targetPath = normalizePath(getTargetPath(input));
if (!targetPath) {
  process.exit(0);
}
const protectedPatterns = [
  /^\.env$/,
  /^\.env\./,
  /\/\.env$/,
  /\/\.env\./,
  /^secrets\//,
  /\/secrets\//
];
for (const pattern of protectedPatterns) {
  if (pattern.test(targetPath)) {
    deny(`Access to protected file path is blocked: ${targetPath}`);
  }
}
process.exit(0);
```

Register it:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Read|Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "node .claude/hooks/protect-sensitive-files.mjs"
          }
        ]
      }
    ]
  }
}
```

## G.4 Format Reminder Hook

Create:

```
.claude/hooks/post-edit-format-reminder.mjs
```

Use:

```js
import { existsSync, readFileSync } from "node:fs";
function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch {
    return null;
  }
}
function readHookInput() {
  try {
    const raw = readFileSync(0, "utf8").trim();
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
function getFilePath(input) {
  return input.tool_input?.file_path || "";
}
const input = readHookInput();
const filePath = getFilePath(input);
if (!filePath.startsWith("src/") && !filePath.startsWith("tests/")) {
  process.exit(0);
}
const packageJson = existsSync("package.json") ? readJson("package.json") : null;
const hasFormatScript = Boolean(packageJson?.scripts?.format);
if (!hasFormatScript) {
  process.exit(0);
}
console.log(
  JSON.stringify({
    systemMessage:
      "A source or test file changed and this project has a format script. Run npm run format before final verification when appropriate."
  })
);
```

## G.5 Hook Test Script

Create:

```
scripts/test-hooks.mjs
```

Use:

```js
import { spawnSync } from "node:child_process";
function runHook(scriptPath, payload) {
  return spawnSync("node", [scriptPath], {
    input: JSON.stringify(payload),
    encoding: "utf8"
  });
}
function assert(condition, message) {
  if (!condition) {
    console.error(message);
    process.exit(1);
  }
}
function parseOutput(stdout) {
  const trimmed = stdout.trim();
  if (!trimmed) {
    return null;
  }
  try {
    return JSON.parse(trimmed);
  } catch {
    console.error(`Hook output was not valid JSON: ${trimmed}`);
    process.exit(1);
  }
}
function assertDenied(result, label) {
  const output = parseOutput(result.stdout);
  const decision = output?.hookSpecificOutput?.permissionDecision;
  assert(result.status === 0, `${label} should exit successfully.`);
  assert(decision === "deny", `${label} should return a deny decision.`);
}
function assertSilent(result, label) {
  assert(result.status === 0, `${label} should exit with status 0.`);
  assert(result.stdout.trim() === "", `${label} should not write stdout.`);
}
function assertSystemMessage(result, label) {
  const output = parseOutput(result.stdout);
  assert(result.status === 0, `${label} should exit with status 0.`);
  assert(Boolean(output?.systemMessage), `${label} should return a systemMessage.`);
}
assertDenied(
  runHook(".claude/hooks/block-risky-bash.mjs", {
    tool_name: "Bash",
    tool_input: {
      command: "rm -rf dist"
    }
  }),
  "risky Bash command"
);
assertSilent(
  runHook(".claude/hooks/block-risky-bash.mjs", {
    tool_name: "Bash",
    tool_input: {
      command: "npm run check:full"
    }
  }),
  "safe Bash command"
);
assertDenied(
  runHook(".claude/hooks/protect-sensitive-files.mjs", {
    tool_name: "Read",
    tool_input: {
      file_path: ".env"
    }
  }),
  "protected file read"
);
assertSilent(
  runHook(".claude/hooks/protect-sensitive-files.mjs", {
    tool_name: "Read",
    tool_input: {
      file_path: "src/main.js"
    }
  }),
  "normal file read"
);
assertSystemMessage(
  runHook(".claude/hooks/post-edit-reminder.mjs", {
    tool_name: "Edit",
    tool_input: {
      file_path: "src/main.js"
    }
  }),
  "post-edit reminder"
);
console.log("Hook tests passed.");
```

Add to package.json:

```json
{
  "scripts": {
    "test:hooks": "node scripts/test-hooks.mjs"
  }
}
```

Run:

```
npm run test:hooks
```

## G.6 Complete Hook Settings Example

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "node .claude/hooks/block-risky-bash.mjs"
          }
        ]
      },
      {
        "matcher": "Read|Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "node .claude/hooks/protect-sensitive-files.mjs"
          }
        ]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "node .claude/hooks/post-edit-reminder.mjs"
          },
          {
            "type": "command",
            "command": "node .claude/hooks/post-edit-format-reminder.mjs"
          }
        ]
      }
    ]
  }
}
```

## G.7 Hook Maintenance Rules

Keep hooks small.

Keep hooks fast.

Test hooks with sample payloads.

Do not hide broad automation inside hooks.

Do not use hooks for product decisions.

Do not weaken safety hooks without approval.

Use /hooks to inspect loaded hook configuration.

Run npm run test:hooks after hook changes.

Run npm run check:full before accepting hook changes.
