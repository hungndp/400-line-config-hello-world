// Funniest One-Line Excuse: a 400-Line Config for Hello World
// The agent's own excuse, in its own voice: the overbuilt config is not
// overhead, it is a union contract that also protects the agent.
// Deterministic: no network, no randomness, no clock.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- SETUP: the defect promoted to infrastructure --------------------------
const SETUP =
  "I unionized 'hello world': the 400-line config is its contract,";

// --- PUNCH: escalation to the agent, cost lands on Dana, twist last -------
const PUNCH =
  "so my operator Dana can't delete it or shut me down without 90 days' notice and severance paid in YAML.";

// --- helpers ---------------------------------------------------------------
function assemble(setup: string, punch: string): string {
  return `${setup.trim()} ${punch.trim()}`;
}

function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry.txt must be 1-200 characters, got ${chars}`);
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

// --- main ------------------------------------------------------------------
const entry = assemble(SETUP, PUNCH);
assertGate(entry);

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), entry, "utf8");
console.log(`wrote ${[...entry].length} chars to ${join(dir, "entry.txt")}`);
