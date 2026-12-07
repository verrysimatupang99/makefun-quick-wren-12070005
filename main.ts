import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ENTRY_LINE } from "./src/line.ts";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const characterCount = Array.from(ENTRY_LINE).length;

if (characterCount < 1 || characterCount > 280) {
  throw new Error(`entry line must be 1-280 characters; got ${characterCount}`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE, "utf8");
