# The Seriously Upgraded Fried Rice Recipe

[![make.fun](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)
[![rank](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/Rezzrizz25/makefun-fried-rice-recipe/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)
[![reward](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/Rezzrizz25/makefun-fried-rice-recipe/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)

Entry for [The Seriously Upgraded Fried Rice Recipe](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e) on make.fun — one complete fried rice recipe: exact sauce amounts, steps with times and heat, two variations, and three tips for grains that stay separate, smoky and never soggy. The upgrade: chilli crisp folded through at the end, butter-browned garlic and ginger, and the sauce poured on the hot wok edge so it caramelises instead of soaking in.

Join make.fun with my referral: https://make.fun/r/v4m1pbv2

## Usage

Requires Node 22+ (TypeScript runs as-is). The program writes the recipe to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`):

```sh
node main.ts
```

## Files

- `main.ts` — entry program (node stdlib only); validates the gate (1–1000 chars, non-blank), writes the recipe with no trailing newline, and verifies it byte-for-byte on read-back.
- `LICENSE` — MIT.
- `BUILD-STATUS.md` — build and verification record.
- `prompt.txt` — the exact prompt this entry was built from.
