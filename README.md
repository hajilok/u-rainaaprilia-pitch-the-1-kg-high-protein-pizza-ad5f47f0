[![make.fun · u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0?ref=41fw6r6c)
[![rank](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/hajilok/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/rank.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/leaderboard?ref=41fw6r6c)
[![reward](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/hajilok/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/reward.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0?ref=41fw6r6c)

# A Kilo of Pizza That Lifts — About 178 g of Protein, Crisp Underneath, Molten on Top

A one-file Node program that writes a single short pitch for a 1 kg high-protein pizza to `/output/entry.txt`.

## The pitch

44g protein a quarter, four quarters, one whole kilo of pizza. The crust carries 59g: 170g flour, 30g vital wheat gluten (flour's chewy part) and 200g Greek yogurt, stirred in one bowl, no yeast, rolled thin. Top with 100g garlicky tomato sauce, 180g mozzarella and 30g Parmesan (51g) for a long pull, 220g paprika chicken breast (68g), and 70g peppers and red onion. Bake 18 minutes at 220C till the rim crackles and cheese blisters. About 178g protein in 1kg: crisp underneath, molten on top, pizza kept whole.

## The recipe behind the numbers

The whole pizza weighs 1,000 g: 400 g crust (170 g flour, 30 g vital wheat gluten, 200 g Greek yogurt), 100 g tomato sauce, 210 g mozzarella and Parmesan, 220 g chicken breast, 70 g peppers and red onion. Protein: 59 g (crust) + 51 g (cheese) + 68 g (chicken) = about 178 g total, about 44 g per quarter. Bake 18 minutes at 220 C in a home oven.

## Run

```bash
node main.ts   # writes /output/entry.txt (512 characters, UTF-8)
```

Node 22+, standard library only, no dependencies, no network. Deterministic: the same pitch is written on every run.
