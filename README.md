# Uptime

This npm workspace runs a React dashboard, an Express API, a scheduler and a
check worker. The dashboard starts with zero monitors. Both background
processes idle until stopped. No MongoDB connection or credentials are needed.

## Run locally

Use Node.js 26 and npm 11 (the root manifest pins npm 11.19.1). From the
repository root, install dependencies and start all four apps with Turborepo.

```sh
npm ci
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173). Expect **No monitors
yet**. In a second terminal, run `curl -i http://localhost:3000/health`.
Expect HTTP 200 and `{"status":"ok"}`. This checks the API process alone.
Press Ctrl+C in the first terminal to stop the group.

## Run apps independently

After installing dependencies, run any of these commands from the root.
Use separate terminals to keep multiple apps running.

| App | Command | Startup check |
| --- | --- | --- |
| Dashboard | `npm run dev -w @uptime/web` | Open the Vite URL and check the monitor count is zero. |
| API | `npm run dev -w @uptime/api` | Request `/health` on port 3000 or the port set by `PORT`. |
| Scheduler | `npm run dev -w @uptime/scheduler` | Look for `scheduler started (idle)`. |
| Check worker | `npm run dev -w @uptime/check-worker` | Look for `check-worker started (idle)`. |

To check isolation, leave the API running and start the check worker in two
terminals. Press Ctrl+C in one worker terminal. Confirm that the other worker
remains running and the health request still returns HTTP 200. Stop the
remaining processes with Ctrl+C. Neither background process schedules jobs,
probes websites or writes to MongoDB.

## Verify the workspace

```sh
npm run build
npm run typecheck
npm test
```

The tests cover API health and shutdown on SIGINT and SIGTERM for both
background processes.

## Planned monitoring flow

The dashboard will use the API to create, list and pause monitors stored in
MongoDB. A scheduler will enqueue each due check once per monitor and scheduled
time. Workers will claim jobs with expiring leases, run bounded checks and
save results for the API to serve. See [the architecture diagrams](ARCHITECTURE.md)
for the current entry points and planned data flow.
