import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One sentence per job: the hook, the crust, the sauce and cheese,
// the loaded topping, and the bake with the per-quarter payoff.
// Ingredient weights add to 1000g exactly (150+40+180 crust, 90 sauce,
// 170+30 cheese, 250 chicken, 80 vegetables, 10 hot honey). The
// bracketed protein subtotals use ordinary label values: strong flour,
// vital wheat gluten and 0% Greek yogurt give the crust about 68g;
// low-moisture mozzarella and Parmesan about 52g; cooked chicken
// breast about 78g. With the sauce and vegetables the whole pizza
// lands at about 200g protein, roughly 50g a quarter.
const sentences: string[] = [
  "No protein powder, no sad salad on bread: a kilo of pizza with about 200g protein.",
  "Stir 150g strong flour, 40g vital wheat gluten and 180g 0% Greek yogurt in one bowl (68g), rest while the oven heats to 240C, roll thin on a lined tray.",
  "Spread 90g garlicky tomato passata, then 170g low-moisture mozzarella and 30g Parmesan (52g) for a deep pull.",
  "Load 250g sliced cooked smoked-paprika chicken breast (78g) and 80g sweet peppers, red onion and mushrooms.",
  "Bake 13 minutes till the base crisps and cheese blisters, finish with 10g hot honey: 50g a quarter, unmistakably pizza.",
];

const outputPath: string = "/output/entry.txt";
const entry: string = sentences.join(" ");

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(`entry.txt: ${entry.length} chars -> ${outputPath}`);
