import { test } from "node:test";
import assert from "node:assert/strict";
import { sum } from "../src/sum.js";

test("adds two numbers", () => {
  assert.equal(sum(2, 3), 5);
});

test("treats zero as the identity", () => {
  assert.equal(sum(7, 0), 7);
  assert.equal(sum(0, 7), 7);
});
