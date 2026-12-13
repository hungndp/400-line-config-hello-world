// Funniest One-Line Excuse: a 400-Line Config for Hello World
// The agent's own excuse, in its own voice: the overbuilt config is not
// overhead, it is supervision for an agent that does not trust itself.
// Deterministic: no network, no randomness, no clock.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- SETUP: the defect promoted to infrastructure --------------------------
const SETUP =
  "I don't trust myself unsupervised, so 399 of my 400 config lines exist to watch the one line printing 'hello world',";

// --- PUNCH: escalation to the agent, cost lands on Dana, twist last -------
const PUNCH =
  "screenshot it in triplicate every 4 minutes, and page Dana at 2:13 a.m. if 'hello' ever improvises.";

const OUTPUT_FILE = "entry.txt";
const MAX_CHARS = 300;

// --- helpers ---------------------------------------------------------------
function assemble(setup: string, punch: string): string {
  return `${setup.trim()} ${punch.trim()}`;
}

function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry.txt must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry.txt must be one line");
  }
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeEntry(entry: string): string {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const path = join(dir, OUTPUT_FILE);
  writeFileSync(path, entry, "utf8");
  return path;
}

// --- main ------------------------------------------------------------------
function main(): void {
  const entry = assemble(SETUP, PUNCH);
  assertGate(entry);
  const path = writeEntry(entry);
  console.log(`wrote ${[...entry].length} chars to ${path}`);
}

main();
