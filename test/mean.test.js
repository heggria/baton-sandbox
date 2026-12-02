import { test } from "node:test";
import assert from "node:assert/strict";
import { mean } from "../src/mean.js";

test("averages a list of numbers", () => {
  assert.equal(mean([2, 4, 6]), 4);
});

test("the mean of an empty list is zero", () => {
  assert.equal(mean([]), 0);
});
