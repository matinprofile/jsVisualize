import test from "node:test";
import assert from "node:assert/strict";
import { validatePercentage, validateColumns } from "../src/validation.js";

test("accepts percentage boundaries and decimals", () => {
  for (const value of [0, 0.5, 56, 99.9, 100]) assert.equal(validatePercentage(value), value);
});

test("rejects invalid percentages", () => {
  for (const value of [-1, 101, NaN, Infinity, "50", null]) {
    assert.throws(() => validatePercentage(value), RangeError);
  }
});

test("validates grid column counts", () => {
  assert.equal(validateColumns(10), 10);
  for (const value of [0, 101, 2.5, "10"]) {
    assert.throws(() => validateColumns(value), RangeError);
  }
});
