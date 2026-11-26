// The Internet in One Word — entry program.
// One word for the whole internet: feral.
// It is wild, untamed and unmoderated; nobody is in charge of it,
// and everyone on it behaves like something raised by wolves.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "feral";
const MAX_CHARS = 30; // gate: entry.txt must be 1-30 UTF-8 chars

if (WORD.length < 1 || WORD.length > MAX_CHARS) {
  throw new Error(`word must be 1-${MAX_CHARS} chars, got ${WORD.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, WORD, "utf8");
