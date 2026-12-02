// Last Words at One Percent — make.fun entry
// The program writes the dying battery's final line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (one line, 1-200 chars).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "You had me at 100% this morning and chose to watch a man eat a sandwich for an hour. Goodbye.";

// The gate requires 1-200 characters of non-whitespace UTF-8 text.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-200 chars, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Paths are built from import.meta.url + MAKEFUN_OUTPUT_DIR only:
// the grader runs from another directory, so no relative paths.
const repoRoot = dirname(fileURLToPath(import.meta.url));
void repoRoot;

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// No trailing newline: the file is exactly the one line, nothing else.
writeFileSync(outPath, ENTRY, "utf8");
