import assert from "node:assert/strict";
import { test } from "node:test";
import { formatVnd, totalWithVat } from "../src/price.js";

test("adds VAT and rounds to whole đồng", () => {
  assert.equal(totalWithVat(100000), 108000);
  assert.equal(totalWithVat(99999), 107999);
  assert.equal(totalWithVat(1000, 0.1), 1100);
});

test("refuses a negative or non-numeric amount", () => {
  assert.throws(() => totalWithVat(-1), RangeError);
  assert.throws(() => totalWithVat(Number.NaN), RangeError);
});

test("formats đồng with dot grouping", () => {
  assert.equal(formatVnd(1234567), "1.234.567 đ");
  assert.equal(formatVnd(0), "0 đ");
});
