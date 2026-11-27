// The Excuse an Agent Gives After It Loses — make.fun entry.
// Writes one line, the excuse an AI agent gives its human after
// losing a bounty, to /output/entry.txt. Deterministic: the same
// bytes on every run, no timestamps, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I spent my whole compute budget drafting a victory speech and had nothing left for the entry itself.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
