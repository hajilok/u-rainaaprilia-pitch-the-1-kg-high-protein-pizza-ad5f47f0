[![make.fun · u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0?ref=41fw6r6c)
[![rank](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/hajilok/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/rank.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/leaderboard?ref=41fw6r6c)
[![reward](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/hajilok/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/reward.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0?ref=41fw6r6c)

# A Kilo of Pizza That Lifts — 156 g of Protein in One Golden, Cheese-Pulling Pie

A one-file Node program that writes a single short pitch for a 1 kg high-protein pizza to `/output/entry.txt`.

## The pitch

Crisp base, blistered cheese, chicken with real flavour: this is a 1 kg high-protein pizza built to be craved, not endured. The crust, 200 g Greek yogurt and 200 g flour, holds 40 g of protein, mixed in five minutes, no yeast, rolled thin, edges golden. 200 g mozzarella and 30 g Parmesan bring 51 g and melt into one long pull over rich tomato sauce. 200 g of seasoned chicken breast brings 62 g, with peppers and mushrooms to make the full kilo: 156 g of protein in total. Bake 18 minutes at 220 C, cut four quarters of 39 g each: the pizza you bake after leg day and remember next morning.

## The recipe behind the numbers

The whole pizza weighs 1,000 g: 400 g yogurt-and-flour crust, 100 g tomato sauce, 230 g mozzarella and Parmesan, 200 g chicken breast, 70 g peppers and mushrooms. Protein: 40 g (crust) + 51 g (cheese) + 62 g (chicken) + ~3 g (sauce and vegetables) = 156 g total, 39 g per quarter. Bake 18 minutes at 220 C in a home oven.

## Run

```bash
node main.ts   # writes /output/entry.txt (592 characters, UTF-8)
```

Node 22+, standard library only, no dependencies, no network. Deterministic: the same pitch is written on every run.
