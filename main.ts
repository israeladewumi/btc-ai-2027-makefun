import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One bold, checkable 2027 prediction naming Bitcoin and AI together.
const entryParts = [
  "By 31 Dec 2027, an AI treasury with no human signer ",
  "and Bitcoin will trade much higher.",
];
const entry = entryParts.join("");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryFile, entry, "utf8");
