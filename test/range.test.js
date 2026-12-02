import { test } from "node:test";
import assert from "node:assert/strict";
import { range } from "../src/range.js";

test("counts up from start and stops before end", () => {
  assert.deepEqual(range(0, 3), [0, 1, 2]);
});

test("is empty when start equals end", () => {
  assert.deepEqual(range(2, 2), []);
});
