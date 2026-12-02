import assert from "node:assert/strict";
import { test } from "node:test";
import { half } from "../src/half.js";

test("halves a number", () => {
  assert.equal(half(10), 5);
  assert.equal(half(3), 1.5);
  assert.equal(half(-8), -4);
  assert.equal(half(0), 0);
});
