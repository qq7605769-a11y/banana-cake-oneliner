// One Pound, One Perfect Banana Cake — make.fun entry.
// Writes the complete recipe to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `ONE-POUND BANANA CAKE

1 lb (454 g) each: plain flour, soft butter, caster sugar, shelled eggs (4-5), very ripe bananas, mashed. Plus 1 tsp baking powder, 1 tsp bicarbonate of soda, salt, 1 tsp vanilla.

Heat oven to 170 C / 150 C fan (325 F). Butter and line a 23 cm round tin.
Beat butter and sugar 4 minutes until pale and fluffy. Beat in eggs one at a time, then vanilla and mashed banana. Fold in flour, baking powder, bicarb and salt; stop when no flour streaks remain.
Pour in, level, bake 55-65 minutes until golden, a skewer comes out clean and the top springs back. Cool 10 minutes in the tin, then on a rack.

VARIATIONS: 1) Fold in 100 g dark chocolate chips and a pinch of cinnamon. 2) Swap half the sugar for brown sugar and top with sliced banana and demerara for a caramel crust.

TIPS: 1) Bananas must be black-spotted - underripe fruit gives no flavour. 2) Never overmix once the flour is in, or the crumb turns tough. 3) Check from 50 minutes; five extra minutes dries it out.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} chars to ${join(outDir, "entry.txt")}`);
