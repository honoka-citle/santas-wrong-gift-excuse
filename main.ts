import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Ho ho ho. In my defense, your handwriting said 'a pony', the " +
  "elves read " +
  "'a phony', and now there's a man named Greg in your living room " +
  "wearing a bow. Merry Christmas.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
