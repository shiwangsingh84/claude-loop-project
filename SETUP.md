# Setup

A short checklist for getting `claude-loop-workspace` running locally.

## Checklist

1. Install Node.js 18 or newer — confirm with `node --version`.
2. Clone the repository and change into its directory.
3. Install dependencies with `npm install`.
4. Start the dev server with `npm run dev` and open the printed URL.
5. Confirm the project is healthy with `npm run check`.

## Core commands

| Command | Purpose |
| --- | --- |
| `npm install` | Install dependencies from `package-lock.json`. |
| `npm run dev` | Start the Vite dev server on `127.0.0.1` with hot reload. |
| `npm run test` | Run the Vitest suite once in a jsdom environment. |
| `npm run build` | Produce a production bundle in `dist/`. |
| `npm run check` | Run the tests, then build — the full verification gate. |

## Safety rule

Run `npm run check` and see it pass before committing or pushing. It is the
single gate that covers this project: if the tests fail, the build never runs,
and nothing half-broken reaches the branch.

Two supporting habits:

- Leave `npm run dev` bound to `127.0.0.1`. The binding is deliberate — it keeps
  the dev server on loopback instead of exposing it to the local network.
- Keep `dist/`, `node_modules/`, and `.idea/` out of commits. They are generated
  or machine-local, and `.gitignore` already excludes them.