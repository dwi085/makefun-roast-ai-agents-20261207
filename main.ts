// Best One-Line Roast of AI Agents Wins
// Writes a single-sentence roast of overhyped AI agents to /output/entry.txt.
// Deterministic: same bytes on every run. No network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "It has a tool for everything except knowing when to stop asking you questions.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate check before writing: 1-160 chars, exactly one sentence.
const chars = [...ROAST].length;
if (chars < 1 || chars > 160) {
  throw new Error(`roast must be 1-160 characters, got ${chars}`);
}
if ((ROAST.match(/\./g) ?? []).length !== 1 || !ROAST.endsWith(".")) {
  throw new Error("roast must be exactly one sentence");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ROAST, "utf8");
console.log(`wrote ${chars} characters to ${OUT_FILE}`);
