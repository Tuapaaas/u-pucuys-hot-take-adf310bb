// Hot Take — make.fun entry.
// Writes one unhedged hot take on AI coding agents to entry.txt.
// The program is stdlib-only: it checks the gate (UTF-8, 1-199
// characters, a single non-blank line) before writing the line, so a
// bad line fails loudly instead of shipping an invalid entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Merging agent-written code you never read is not delegation, it is abdication.";

function main(): void {
  // Gate: exactly one line, 1-199 characters, not only whitespace.
  if (LINE.length < 1 || LINE.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0 || LINE.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
