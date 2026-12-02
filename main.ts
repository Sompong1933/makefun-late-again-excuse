// Entry for make.fun's "Late Again: Funniest One-Line Excuse" bounty.
// The excuse itself lives in entry.txt; this program validates it against
// the bounty gate (one line, 1-160 characters) and copies it to
// /output/entry.txt, where the judge reads it.
//
// The line (88 chars): a pigeon stole the car keys and had to be bought
// off with breadcrumbs — a premise nobody else in a 596-entry field is
// likely to use (no traffic, alarm, lift, smart lock, goose, or goldfish).
// It reads like a real excuse told to a boss: apologise first, then the
// absurd detail lands the laugh on its own, with no setup needed.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 160) {
  throw new Error(`entry must be at most 160 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
