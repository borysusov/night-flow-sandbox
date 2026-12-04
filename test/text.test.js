import { test } from "node:test";
import assert from "node:assert/strict";
import { slugify } from "../src/text.js";

test("slugify lowercases and joins words with -", () => {
  assert.equal(slugify("Hello World"), "hello-world");
});

test("slugify collapses runs of non a-z0-9 into one -", () => {
  assert.equal(slugify("Rock & Roll!!"), "rock-roll");
});

test("slugify trims leading and trailing -", () => {
  assert.equal(slugify("  --Hi--  "), "hi");
});

test("slugify cuts to maxLength without a trailing -", () => {
  assert.equal(slugify("Hello big world", { maxLength: 9 }), "hello-big");
  assert.equal(slugify("Hello big world", { maxLength: 6 }), "hello");
});
