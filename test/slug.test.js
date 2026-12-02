import assert from "node:assert/strict";
import { test } from "node:test";
import { slugify } from "../src/slug.js";

test("drops Vietnamese marks and joins words with dashes", () => {
  assert.equal(slugify("Đặt lịch hẹn nha khoa"), "dat-lich-hen-nha-khoa");
  assert.equal(slugify("  Bảng giá 2026!  "), "bang-gia-2026");
});

test("returns an empty slug for text without letters or digits", () => {
  assert.equal(slugify("---"), "");
});
