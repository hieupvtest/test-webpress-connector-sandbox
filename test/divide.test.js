import assert from "node:assert/strict";
import { test } from "node:test";
import { divide } from "../src/divide.js";

test("divides two numbers", () => {
  assert.equal(divide(6, 3), 2);
  assert.equal(divide(-9, 2), -4.5);
  assert.equal(divide(0, 5), 0);
});

test("throws when dividing by zero", () => {
  assert.throws(() => divide(1, 0), RangeError);
  assert.throws(() => divide(0, 0), RangeError);
  assert.throws(() => divide(1, -0), RangeError);
});
