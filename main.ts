// Baccarat Rouge 540: Write the Home Recipe
// Writes an original inspired-by DIY recipe to /output/entry.txt
// and prints it to stdout. No network, no external files.

import { mkdirSync, writeFileSync } from "node:fs";

const entry = `BR540 AT HOME — original inspired-by blend, not a copy of the commercial formula.

YOU NEED (perfumery suppliers; saffron from a spice shop): saffron tincture 10%, jasmine absolute, amberwood, ambergris 3%, fir balsam, cedarwood, ambroxan 10%, oakmoss absolute, ethyl maltol 10%, perfumer's alcohol, 50 ml amber glass bottle.

CONCENTRATE — 200 drops = 10 ml (20 drops = 1 ml). Blend base first, then heart, then top; swirl after each: fir balsam 16, cedarwood 22, ambroxan 40, oakmoss 6, ethyl maltol 16; amberwood 30, ambergris 20; jasmine 10, saffron 40.

DILUTE: add 40 ml perfumer's alcohol = 20% extrait, wearable as-is.

MACERATE: shake daily for a week, rest 4 weeks cool, dark (6 better); the saffron–amberwood–balsam spine rounds off and the sugar note loses its edge. Filter if cloudy.

WEAR & STORE: 2 sprays on pulse points. Patch-test first; skip broken skin. Store upright, cool, dark, out of sun; use within 12 months. Opens saffron-sweet, dries to amberwood and balsam-cedar.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
process.stdout.write(entry + "\n");
