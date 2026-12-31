import {
  adjectives,
  animals,
  birds,
  dictionaries,
  flowersAndTrees,
  foods,
  fruits,
  rivers,
  seasons,
  spices,
} from "./dictionaries.js";

export {
  adjectives,
  animals,
  birds,
  dictionaries,
  flowersAndTrees,
  foods,
  fruits,
  rivers,
  seasons,
  spices,
};

// Small deterministic PRNG (mulberry32) seeded from a string/number hash,
// so the same seed always produces the same name.
function hashSeed(seed) {
  const text = String(seed);
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(a) {
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const STYLES = {
  lowerCase: (word) => word.toLowerCase(),
  upperCase: (word) => word.toUpperCase(),
  capital: (word) =>
    word
      .split("-")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
      .join("-"),
};

/**
 * Generate a unique, memorable name from Indian word dictionaries.
 *
 * @param {object} [options]
 * @param {string[][]} [options.dictionaries] Word lists to pick from, in order.
 *   Defaults to [adjectives, birds, foods].
 * @param {string} [options.separator="-"] Separator between words.
 * @param {number} [options.length] Number of words (defaults to dictionaries.length).
 * @param {"lowerCase"|"upperCase"|"capital"} [options.style="lowerCase"]
 * @param {string|number} [options.seed] Same seed => same name, every time.
 * @returns {string} e.g. "spicy-peacock-biryani"
 */
export function uniqueIndianName(options = {}) {
  const {
    dictionaries: dicts = [adjectives, birds, foods],
    separator = "-",
    length = dicts.length,
    style = "lowerCase",
    seed,
  } = options;

  if (!Array.isArray(dicts) || dicts.length === 0) {
    throw new TypeError("dictionaries must be a non-empty array of word lists");
  }
  for (const dict of dicts) {
    if (!Array.isArray(dict) || dict.length === 0) {
      throw new TypeError("each dictionary must be a non-empty array of strings");
    }
  }
  if (!Number.isInteger(length) || length < 1 || length > dicts.length) {
    throw new RangeError(
      `length must be between 1 and ${dicts.length} (the number of dictionaries)`
    );
  }
  if (!STYLES[style]) {
    throw new RangeError(`style must be one of: ${Object.keys(STYLES).join(", ")}`);
  }

  const random = seed === undefined ? Math.random : mulberry32(hashSeed(seed));
  const words = dicts
    .slice(0, length)
    .map((dict) => STYLES[style](String(dict[Math.floor(random() * dict.length)])));
  return words.join(separator);
}

export default uniqueIndianName;
