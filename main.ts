import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Seriously Upgraded Fried Rice Recipe — one complete fried rice
// recipe: exact sauce amounts, steps with times and heat, two variations,
// three tips for grains that stay separate, smoky and never soggy.
const ENTRY =
  "CHILLI-CRISP FRIED RICE - for 2.\nSAUCE (mix first): 2 tbsp light soy, 1 tbsp oyster sauce, 1 tsp dark soy, 1 tsp sesame oil, 1 tsp sugar, ½ tsp white pepper.\nYOU NEED: 3 cups cold day-old jasmine rice, 150 g chicken thigh, 2 eggs, 100 g peas and carrots, 3 spring onions, 4 garlic cloves, 1 tbsp ginger, 2 tbsp chilli crisp, 1 tbsp butter.\n1. Wok, highest heat, 1 tbsp oil; chicken 3 min until golden, remove.\n2. Butter in; garlic and ginger 30 sec - fragrant, not brown.\n3. Eggs in, scramble 30 sec, push aside.\n4. Rice in, press flat, leave 1 min untouched - the smoke lives here. Toss, repeat 2 min.\n5. Sauce around the wok edge, toss 1 min. Chicken, veg back, 2 min. Chilli crisp and spring onions, toss 30 sec. Serve.\nVARIATIONS: prawns for chicken (2 min); smoked tofu, fried egg on top.\nTIPS: (1) Cold day-old rice only - fresh rice steams and clumps. (2) Hottest wok, small batches, never crowd it. (3) Sauce on the hot wok edge, never on the rice - it caramelises instead of soaking in.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Gate: /output/entry.txt must be UTF-8 text of 1-1000 characters, not
// only white space. Each rule names its own failure so a bad entry can
// never slip through silently.
function validate(text: string): void {
  if (typeof text !== "string") throw new Error("gate: entry must be a string");
  if (text.length < 1 || text.length > 1000)
    throw new Error(`gate: entry must be 1-1000 characters, got ${text.length}`);
  if (text.trim().length === 0)
    throw new Error("gate: entry must not be only white space");
}

validate(ENTRY);

// Write the entry with no trailing newline, then read it back and compare
// byte-for-byte so a truncated or altered write is caught, not shipped.
function writeVerified(path: string, text: string): void {
  writeFileSync(path, text, "utf8");
  const written = readFileSync(path, "utf8");
  if (written !== text)
    throw new Error("verify: entry.txt does not match ENTRY byte-for-byte");
}

const outPath = join(outDir, "entry.txt");
writeVerified(outPath, ENTRY);

console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
