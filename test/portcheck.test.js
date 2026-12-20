import { test } from "node:test";
import assert from "node:assert/strict";
import { checkPort } from "../src/index.js";

test("a high unused port is free", async () => {
  const inUse = await checkPort(59999, "127.0.0.1", 500);
  assert.equal(inUse, false);
});

test("checkPort resolves boolean", async () => {
  const r = await checkPort(1, "127.0.0.1", 500);
  assert.equal(typeof r, "boolean");
});
