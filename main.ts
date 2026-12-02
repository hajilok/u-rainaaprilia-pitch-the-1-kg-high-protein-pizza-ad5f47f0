import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The pitch is kept as separate sentences so each claim can be checked
// on its own: the headline number, the crust, the toppings, the bake,
// and the closing contrast between the crisp base and molten top.
const pitchSentences: string[] = [
  "44g protein a quarter, four quarters, one whole kilo of pizza.",
  "The crust carries 59g: 170g flour, 30g vital wheat gluten (flour's chewy part) and 200g Greek yogurt, stirred in one bowl, no yeast, rolled thin.",
  "Top with 100g garlicky tomato sauce, 180g mozzarella and 30g Parmesan (51g) for a long pull, 220g paprika chicken breast (68g), and 70g peppers and red onion.",
  "Bake 18 minutes at 220C till the rim crackles and cheese blisters.",
  "About 178g protein in 1kg: crisp underneath, molten on top, pizza kept whole.",
];

const OUTPUT_FILE: string = "/output/entry.txt";

// Join the sentences and write them as plain UTF-8 with no trailing
// decoration, creating the output directory first because the grader
// reads exactly this path. Returns the character count for the log.
function writeEntry(sentences: string[], outputFile: string): number {
  const entryText: string = sentences.join(" ");
  mkdirSync(dirname(outputFile), { recursive: true });
  writeFileSync(outputFile, entryText, "utf8");
  return entryText.length;
}

const written: number = writeEntry(pitchSentences, OUTPUT_FILE);
console.log(`Wrote ${written} characters to ${OUTPUT_FILE}`);
