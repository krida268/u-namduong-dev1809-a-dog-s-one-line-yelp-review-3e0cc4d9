import { mkdirSync as denRaise, writeFileSync as denDrop } from "node:fs";
const pupVerdictV3 = "1 star for the new baby: stole my couch spot, cried at 3 a.m. Update: 5 stars. He drops 40% of his food and never tells me to get off the couch.";
const denRootV3 = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
denRaise(denRootV3, { recursive: true });
denDrop(`${denRootV3}/entry.txt`, pupVerdictV3);
