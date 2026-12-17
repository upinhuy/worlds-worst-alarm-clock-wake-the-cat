// World's Worst Alarm Clock: Wake the Cat — make.fun entry.
// main.ts copies the committed entry.png to /output/entry.png using
// pure Node standard library only. No rendering happens at runtime:
// the picture was produced during the build and is shipped in the repo.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const source = join(repoRoot, "entry.png");
const destination = join("/output", "entry.png");

mkdirSync("/output", { recursive: true });

// Validate the shipped picture before copying: it must be a whole PNG
// (magic bytes 89 50 4E 47 0D 0A 1A 0A) and at most 1 MiB, per the gate.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const bytes = readFileSync(source);
if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("entry.png is not a valid PNG file");
}
if (statSync(source).size > 1_048_576) {
  throw new Error("entry.png exceeds the 1 MiB gate limit");
}

copyFileSync(source, destination);
console.log(`Wrote ${destination} (${statSync(destination).size} bytes)`);
