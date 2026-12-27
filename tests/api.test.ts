import { strict as assert } from "node:assert";
import { test } from "node:test";
import { once } from "node:events";
import handler from "../api/[endpoint].js";

test("the deployed API handler serves each resource and validates contact before mailing", async (t) => {
  const server = handler.listen(0, "127.0.0.1");
  t.after(() => server.close());
  await once(server, "listening");
  const address = server.address();
  assert.ok(address && typeof address === "object");
  const base = "http://127.0.0.1:" + address.port + "/api/";
  for (const path of ["projects", "skills", "education", "experience"]) {
    const res = await fetch(base + path);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.ok(Array.isArray(data) && data.length > 0);
    if (path === "projects") assert.equal(data.length, 12);
  }
  const invalid = await fetch(base + "contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{}",
  });
  assert.equal(invalid.status, 400);
});
