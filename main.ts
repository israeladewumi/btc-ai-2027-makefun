// Falsifiable on two counts: the size of the stack and the price threshold.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const forecastParts = [
  "In 2027 an AI-run treasury with no human signer will control at least 10,000 BTC, ",
  "and Bitcoin will trade above $150,000 while it does.",
];

const forecastDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(forecastDir, { recursive: true });
writeFileSync(join(forecastDir, "entry.txt"), forecastParts.join(""));
