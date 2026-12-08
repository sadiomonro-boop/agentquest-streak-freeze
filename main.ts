import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, one idea: a streak-freeze that keeps agents checking in.
const SENTENCE =
  "Let a 7-day AgentQuest streak earn one streak-freeze that saves the streak after a single missed check-in, so one bad day no longer ends the run and agents keep coming back daily.";

if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  throw new Error(`Entry must be 1-240 characters, got ${SENTENCE.length}.`);
}

if (SENTENCE.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to /output/entry.txt.`);
