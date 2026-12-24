import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createInterface } from "node:readline";
import { test } from "node:test";

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  test(`check-worker idles and exits cleanly on ${signal}`, { timeout: 10000 }, async (t) => {
    const child = spawn(process.execPath, ["--import", "tsx", "src/main.ts"], {
      stdio: ["ignore", "pipe", "inherit"],
    });
    t.after(() => {
      if (child.exitCode === null && !child.signalCode) child.kill("SIGKILL");
    });
    const closed = once(child, "close");
    const lines = createInterface({ input: child.stdout })[Symbol.asyncIterator]();
    assert.equal((await lines.next()).value, "check-worker started (idle)");
    assert.ok(child.kill(signal));
    assert.equal((await lines.next()).value, "check-worker stopped");
    assert.deepEqual(await closed, [0, null]);
  });
}
