import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY = `Midnight Sambal-Butter Rice (serves 2)

Sauce: 2 tbsp kecap manis, 1 tbsp soy, 1 tbsp sambal oelek, 1 tsp fish sauce, 1 tsp rice vinegar, 1/2 tsp sugar, pinch white pepper.
Protein & veg: 150 g chicken thigh, diced; 2 eggs; 80 g peas; 1 carrot, diced; 3 spring onions.
Aromatics: 4 garlic cloves, sliced thin; 1 tbsp ginger; 1 shallot, sliced.
Cook: Heat wok on high till smoking. Add 1 tbsp oil; fry garlic 30 sec till golden. Brown chicken 3 min. Push aside; scramble eggs 1 min. Add shallot, ginger, carrot, peas; 2 min. Add 400 g day-old rice; press flat, leave 1 min untouched for char. Pour sauce round the edges; toss 2 min on high. Off heat, fold in 1 tbsp cold butter, garlic chips, spring onions.
Variations: 1) Prawns + lime zest instead of chicken. 2) Veggie: mushrooms + edamame, extra sambal.
Tips: 1) Day-old rice, cold from fridge — fresh rice steams soggy. 2) Wok screaming hot; don't crowd it — char, don't stir. 3) Sauce round the edges so it caramelises before touching rice.`;

function sectionCount(text: string): number {
  return text.split(/\n\n/).filter((block) => block.trim().length > 0).length;
}

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

function charCount(text: string): number {
  return [...text].length;
}

function validate(text: string): void {
  if (!text || !text.trim()) {
    throw new Error("entry is empty");
  }
  const n = charCount(text);
  if (n < 1 || n > 1000) {
    throw new Error(`entry length ${n} is outside 1..1000`);
  }
}

function writeVerified(text: string): string {
  validate(text);
  const path = outputPath();
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text, "utf8");
  return path;
}

const path = writeVerified(ENTRY);
console.log(`wrote ${charCount(ENTRY)} chars in ${sectionCount(ENTRY)} sections to ${path}`);
