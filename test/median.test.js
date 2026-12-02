import { test } from "node:test";
import assert from "node:assert/strict";
import { median } from "../src/median.js";

test("takes the middle value of an odd-length list", () => {
  assert.equal(median([10, 9, 2]), 9);
});

test("averages the two middle values of an even-length list", () => {
  assert.equal(median([1, 3, 2, 4]), 2.5);
});
