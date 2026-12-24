import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import { app } from "../src/app.js";

test("GET /health works without MongoDB or workers", async (t) => {
  const server = app.listen(0, "127.0.0.1");
  t.after(() => server[Symbol.asyncDispose]());
  await once(server, "listening");
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  const response = await fetch(`http://127.0.0.1:${address.port}/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok" });
});
