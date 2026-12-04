import { test } from "node:test";
import assert from "node:assert/strict";
import { add, sum } from "../src/math.js";

test("add adds two numbers", () => {
  assert.equal(add(2, 2), 4);
});

test("sum adds a list of numbers", () => {
  assert.equal(sum([1, 2, 3]), 6);
  assert.equal(sum([]), 0);
});
