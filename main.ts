import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry for make.fun news-image-20261203: "Sum up 3 December's world news
// in one image". The poster (entry.png, 1024x1024, 36 verified stories of
// Thursday 3 December 2026) ships in this repository; this program only
// reproduces it, byte for byte, in the grader's output directory.
// Standard library only, no network, no clock, no randomness: two runs
// always write identical bytes.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
const bytes = readFileSync(source);
const target = join(outDir, "entry.png");
writeFileSync(target, bytes);
const written = readFileSync(target);
if (!written.equals(bytes)) {
  throw new Error("output bytes differ from entry.png");
}
console.log(`wrote entry.png (${bytes.length} bytes) to ${outDir}`);
