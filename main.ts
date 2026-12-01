// Sincerely Not Sorry: A Housecat's One-Line Apology.
// Writes the cat's one-line apology to /output/entry.txt.
// Deterministic: no network, no clock, no randomness, no file reads.
// Never removes the output directory itself: only its children, one by one.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I tipped your coffee onto the keyboard because the cup was parked on my warm keys, and the keys needed a drink more than you did.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
for (const child of readdirSync(out)) {
  rmSync(join(out, child), { recursive: true, force: true });
}
writeFileSync(join(out, "entry.txt"), LINE + "\n", "utf8");
