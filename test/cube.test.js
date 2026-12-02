import assert from "node:assert/strict";
import { test } from "node:test";
import { cube } from "../src/cube.js";

test("cubes a number", () => {
  assert.equal(cube(3), 27);
  assert.equal(cube(-2), -8);
  assert.equal(cube(0), 0);
});
