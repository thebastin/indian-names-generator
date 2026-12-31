# indian-names-generator

Generate unique, memorable names from Indian words — birds, animals, foods,
spices, fruits, flowers and trees, rivers, and monsoon/season words.
No human names, no religious names: just generic Indian words, combined.

```js
import { uniqueIndianName } from "indian-names-generator";

uniqueIndianName();
// "spicy-peacock-biryani"

uniqueIndianName({ seed: "my-project" });
// same seed => same name, every time
```

## Install

```bash
npm install indian-names-generator
```

## Usage

```js
import {
  uniqueIndianName,
  adjectives, birds, foods, spices, seasons, rivers,
} from "indian-names-generator";

// Pick your own dictionaries, in the order you want:
uniqueIndianName({ dictionaries: [spices, birds, foods] });
// "turmeric-hornbill-dosa"

uniqueIndianName({ dictionaries: [adjectives, rivers, seasons], separator: "_" });
// "golden_kaveri_monsoon"

// Two words, capitalised:
uniqueIndianName({ dictionaries: [adjectives, birds], length: 2, style: "capital" });
// "Brave-Kingfisher"

// Custom dictionaries work too:
uniqueIndianName({ dictionaries: [["red", "blue"], ["fort", "palace"]] });
// "blue-fort"
```

CommonJS works as well:

```js
const { uniqueIndianName } = require("indian-names-generator");
```

## API

### `uniqueIndianName(options?)`

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `dictionaries` | `string[][]` | `[adjectives, birds, foods]` | Word lists to pick from, in order |
| `separator` | `string` | `"-"` | Separator between words |
| `length` | `number` | `dictionaries.length` | Number of words to generate |
| `style` | `"lowerCase" \| "upperCase" \| "capital"` | `"lowerCase"` | Word casing |
| `seed` | `string \| number` | — | Same seed always produces the same name |

### Dictionaries

`birds`, `animals`, `foods`, `spices`, `fruits`, `flowersAndTrees`,
`rivers`, `seasons`, `adjectives` — each with 40–60 curated words,
also available together as the `dictionaries` object.

TypeScript types are included. Zero dependencies.

## Licence

MIT © Sebastin (thebastin)

Inspired by [unique-names-generator](https://github.com/andreasonny83/unique-names-generator).
