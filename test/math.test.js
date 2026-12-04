import { test } from "node:test";
import assert from "node:assert/strict";
import { add, sum, median } from "../src/math.js";

test("add adds two numbers", () => {
  assert.equal(add(2, 2), 4);
});

test("sum adds a list of numbers", () => {
  assert.equal(sum([1, 2, 3]), 6);
  assert.equal(sum([]), 0);
});

test("median returns the middle value of an odd-length list", () => {
  assert.equal(median([3, 1, 2]), 2);
});

test("median returns the mean of the two middle values of an even-length list", () => {
  assert.equal(median([4, 1, 3, 2]), 2.5);
});

test("median does not change the input array", () => {
  const numbers = [3, 1, 2];
  median(numbers);
  assert.deepEqual(numbers, [3, 1, 2]);
});

test("median of an empty list throws a RangeError", () => {
  assert.throws(() => median([]), RangeError);
});
