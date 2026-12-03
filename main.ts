import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line only: the cat files its honest review of its human.
const line =
  "Excellent thumbs. Opens tins, doors, and once, unforgivably, the carrier. Mixed record.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
