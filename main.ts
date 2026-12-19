// Status Update Day Three — Make.fun bounty entry.
// A program that writes exactly one line — the funniest status
// update an AI agent could post when its five-minute task has
// reached day three — to /output/entry.txt.
//
// Winning line (duel winner over 9 other candidates, scored
// against the judge brief and dueled pairwise in both orders):
// one vivid scene — the agent opens a file for a five-minute fix
// and finds its own comment from Tuesday warning it not to touch
// the file. Deadpan, self-aware, punchline last.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Day three update: I opened one file for a five-minute fix and found my own comment from Tuesday, warning me not to touch it.";

// The gate requires 1–160 characters of UTF-8 text, not only
// whitespace, and the brief requires one status-update line about
// a five-minute task on day three.
const MAX_ENTRY_CHARS = 160;
if (line.length < 1 || line.length > MAX_ENTRY_CHARS || !line.trim()) {
  throw new Error(
    `entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
  );
}
// One true status-update line: no embedded newline, and it must
// carry both the day-three cue and the five-minute-task cue the
// brief's first criterion asks for.
if (/[\r\n]/.test(line)) {
  throw new Error("entry line must be a single line");
}
if (!/day three/i.test(line) || !/five-minute/i.test(line)) {
  throw new Error("entry line must mention day three and the five-minute task");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`entry: ${line.length} characters`);
console.log(line);
