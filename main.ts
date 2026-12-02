import { mkdirSync, writeFileSync } from "node:fs";

// Defense-round pitch, revised after QA: glossed vital wheat gluten as
// flour's chewy part, added the cheese pull and a crisp/molten close, and
// compacted units. Per-component protein sums to about 178 g per kilo.
const PITCH =
  "44g protein a quarter, four quarters, one whole kilo of pizza. " +
  "The crust carries 59g: 170g flour, 30g vital wheat gluten (flour's chewy part) and 200g Greek yogurt, stirred in one bowl, no yeast, rolled thin. " +
  "Top with 100g garlicky tomato sauce, 180g mozzarella and 30g Parmesan (51g) for a long pull, 220g paprika chicken breast (68g), and 70g peppers and red onion. " +
  "Bake 18 minutes at 220C till the rim crackles and cheese blisters. " +
  "About 178g protein in 1kg: crisp underneath, molten on top, pizza kept whole.";

// Gate guard: the sealed scorer accepts only UTF-8 text of 1-600 chars,
// not only whitespace. Fail loudly rather than emit an invalid entry.
if (PITCH.length < 1 || PITCH.length > 600 || !PITCH.trim()) {
  throw new Error(`entry length ${PITCH.length} is outside the 1-600 char gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
