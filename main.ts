import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line only: the cat files its honest review of its human.
// Revision (2026-12-05): tournament champion — the human is kept on staff
// for exactly one asset, then the distrust list lands on the word "vet".
const line =
  "Would hire again for the thumbs. Would not trust with a suitcase, a bath, or the word 'vet'.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
