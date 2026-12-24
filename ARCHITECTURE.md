# Uptime project map

The npm workspace has four independently runnable apps and two shared packages.
Turborepo runs their scripts. Each arrow below describes a connection in the code.

## Current code

```mermaid
flowchart LR
  subgraph web["apps/web · React + Vite"]
    main["main.tsx"] -->|renders| dashboard["App.tsx · No monitors yet"]
  end
  subgraph api["apps/api · Express"]
    server["server.ts · port 3000 by default"] -->|starts| app["app.ts · GET /health"]
  end
  app -.->|type only| health["packages/contracts · HealthResponse"]
  job["packages/contracts · CheckJob"]
  db["packages/db · connect(uri)"] -->|when called| driver["MongoDB driver"]
  scheduler["apps/scheduler · idle"]
  worker["apps/check-worker · idle"]
```

The dashboard shows a hardcoded zero. The health route returns `{"status":"ok"}`
without checking MongoDB or either background process. Both background processes
wait for SIGINT or SIGTERM. Neither submits jobs or contacts websites.

## Where to start reading

| Question | Entry point |
| --- | --- |
| What appears in the browser? | [React root](apps/web/src/main.tsx) → [Dashboard](apps/web/src/App.tsx) |
| What happens on a health request? | [HTTP listener](apps/api/src/server.ts) → [Route](apps/api/src/app.ts) → [Test](apps/api/test/health.test.ts) |
| What data will a check need? | [CheckJob](packages/contracts/src/index.ts) carries a monitor ID and the original UTC scheduled time. |
| Who opens and closes MongoDB? | [Connection helper](packages/db/src/index.ts) returns a database handle and a close function. No app calls it yet. |
| How do background processes stop? | [Scheduler](apps/scheduler/src/main.ts) and [check worker](apps/check-worker/src/main.ts) clear their idle timers. |

## Planned monitoring flow

This diagram follows one check from configuration to result. These connections are still planned.

```mermaid
flowchart LR
  UI[Dashboard] -->|configure monitors| API[API]
  API -->|save| M[(Monitors)]
  M -->|due monitors| S[Scheduler]
  S -->|enqueue once per monitor and time| Q[(MongoDB jobs)]
  Q -->|claim with a lease| W[Check worker]
  W -->|probe| T[Website]
  W -->|store outcome| R[(Results)]
  R -->|read status| API
  API -->|return status| UI
```

The scheduler decides **when** a check is due. Workers perform checks.
The queue lets multiple workers share that work independently of API traffic.
