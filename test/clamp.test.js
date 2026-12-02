import { test } from "node:test";
import assert from "node:assert/strict";
import { clamp } from "../src/clamp.js";

test("keeps a value that is already in range", () => {
  assert.equal(clamp(5, 0, 10), 5);
});

test("raises a value below the range to the minimum", () => {
  assert.equal(clamp(-1, 0, 10), 0);
});

test("lowers a value above the range to the maximum", () => {
  assert.equal(clamp(11, 0, 10), 10);
});
