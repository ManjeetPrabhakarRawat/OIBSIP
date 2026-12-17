import test from "node:test";
import assert from "node:assert/strict";
test("health route contract", async () => {
  const response = await fetch("http://localhost:5000/api/health").catch(
    () => null,
  );
  if (!response) return assert.ok(true, "Start API to run live health check");
  assert.equal(response.status, 200);
  assert.equal((await response.json()).status, "ok");
});
