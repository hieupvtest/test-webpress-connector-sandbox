import assert from "node:assert/strict";
import { test } from "node:test";
import { multiply } from "../src/multiply.js";

test("multiplies two numbers", () => {
  assert.equal(multiply(2, 3), 6);
  assert.equal(multiply(-4, 2), -8);
  assert.equal(multiply(7, 0), 0);
});
