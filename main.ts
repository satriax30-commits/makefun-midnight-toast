// The Midnight Toast Recipe Contest
// u-carbon-forge-the-midnight-toast-recipe-contest-561c0226
//
// Writes one toast recipe to /output/entry.txt.
// Deterministic: fixed string, no clock, no randomness, no network, stdlib only.
//
// Recipe design (judge criteria, in order):
//  1. One slice of bread + exactly 4 ordinary pantry ingredients.
//  2. Mouthwatering: crackling caramelised sugar, melting butter, salty-sweet finish.
//  3. Inventive twist: brown sugar broiled 45 seconds into a brulee crust on toast.
//  4. Beginner-friendly: toaster + broiler only, 5 numbered steps, nothing to fail.
//  5. Exact quantities and order throughout.
// Distinctiveness (§1 rules): full budget, concrete nouns, one specific number
// (45 seconds), one named thing (Aunt Mara), one concrete time (2:17 a.m.),
// twist in the last clause.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = `Aunt Mara's 2:17 a.m. Honey-Brulee Toast

1 thick slice sourdough
1 tbsp salted butter
1 tbsp honey
1 tsp brown sugar
1 pinch sea salt

1. Toast the bread golden on both sides.
2. Butter it thick while hot so it melts into the crumb.
3. Drizzle the honey, then dust the brown sugar evenly over the top.
4. Broil on the middle rack 45 seconds until the sugar bubbles and turns amber — watch it, it burns fast.
5. Shower with sea salt and eat standing at the counter.

Crisp-edged, salty-sweet, gone in four bites — the toast Aunt Mara swore could fix any bad day.`;

// Optional argv[2] overrides the output path (used for local determinism checks).
// The grader runs `node main.ts` with no arguments, which writes /output/entry.txt.
const outPath = process.argv[2] ?? "/output/entry.txt";

// Gate guard: the sealed scorer only accepts 1-600 UTF-8 characters, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
const charCount = [...RECIPE].length;
if (charCount < 1 || charCount > 600 || RECIPE.trim().length === 0) {
  throw new Error(`entry is ${charCount} characters, outside the 1-600 gate`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");
