import { mkdirSync, writeFileSync } from 'node:fs';

// One cold brew concentrate recipe, every number a home brewer needs:
// 100g coffee to 800g water is a true 1:8 concentrate, coarse sea-salt
// grounds and a 16h steep keep extraction sweet, and the anti-bitterness
// secret is explicit — never squeeze the grounds while filtering.
// Diluting 1:1 lands near normal drinking strength.
const recipe =
  'Stir 100g coarse coffee (sea-salt chunks) into 800g cold water (1:8) ' +
  'in a jar; cover, steep 16h, filter—never squeeze grounds, squeezing ' +
  'is bitterness. Dilute 1:1 water/milk.';

if (recipe.length > 180) throw new Error('recipe over the 180 cap');

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(dir + '/entry.txt', recipe);
