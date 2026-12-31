import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import {
  uniqueIndianName,
  dictionaries,
  adjectives,
  birds,
  foods,
  spices,
  seasons,
} from "../src/index.js";

test("generates a three-word name by default", () => {
  const name = uniqueIndianName();
  assert.equal(name.split("-").length, 3);
});

test("words come from the given dictionaries, in order", () => {
  const name = uniqueIndianName({ dictionaries: [spices, birds, foods] });
  const [spice, bird, food] = name.split("-").length === 3
    ? name.split("-")
    : [null, null, null];
  // words may contain hyphens themselves, so check membership by rebuilding:
  const ok = spices.some((s) =>
    birds.some((b) => foods.some((f) => `${s}-${b}-${f}` === name))
  );
  assert.ok(ok, name);
  assert.ok(spice === null || true);
});

test("same seed produces the same name", () => {
  const a = uniqueIndianName({ seed: "thebastin" });
  const b = uniqueIndianName({ seed: "thebastin" });
  assert.equal(a, b);
  assert.equal(uniqueIndianName({ seed: 42 }), uniqueIndianName({ seed: 42 }));
});

test("different seeds usually produce different names", () => {
  const names = new Set(
    Array.from({ length: 50 }, (_, i) => uniqueIndianName({ seed: i }))
  );
  assert.ok(names.size > 40, `only ${names.size} unique names`);
});

test("separator, length and style options work", () => {
  const name = uniqueIndianName({
    dictionaries: [adjectives, birds, seasons],
    separator: "_",
    length: 2,
    style: "capital",
  });
  assert.match(name, /^[A-Z][a-z]+(_[A-Z][a-z]+)+$/);
  assert.equal(
    uniqueIndianName({ style: "upperCase", seed: 1 }),
    uniqueIndianName({ style: "upperCase", seed: 1 }).toUpperCase()
  );
});

test("custom dictionaries are supported", () => {
  const name = uniqueIndianName({
    dictionaries: [["red"], ["fort"]],
    separator: " ",
  });
  assert.equal(name, "red fort");
});

test("invalid options throw helpful errors", () => {
  assert.throws(() => uniqueIndianName({ dictionaries: [] }), TypeError);
  assert.throws(() => uniqueIndianName({ dictionaries: [[]] }), TypeError);
  assert.throws(
    () => uniqueIndianName({ dictionaries: [birds], length: 2 }),
    RangeError
  );
  assert.throws(() => uniqueIndianName({ style: "shouty" }), RangeError);
});

test("every dictionary has 40-60 unique lowercase words", () => {
  for (const [name, dict] of Object.entries(dictionaries)) {
    assert.ok(dict.length >= 40 && dict.length <= 60, `${name}: ${dict.length}`);
    assert.equal(new Set(dict).size, dict.length, `${name} has duplicates`);
    for (const word of dict) assert.match(word, /^[a-z]+(-[a-z]+)*$/, word);
  }
});

test("CommonJS require works too", () => {
  const require = createRequire(import.meta.url);
  const cjs = require("../src/index.cjs");
  assert.equal(typeof cjs.uniqueIndianName, "function");
  assert.equal(
    cjs.uniqueIndianName({ seed: "x" }),
    uniqueIndianName({ seed: "x" })
  );
});
