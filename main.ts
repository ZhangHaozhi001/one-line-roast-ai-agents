import {
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

// The roast: one sentence about an AI agent that re-checks its entry
// until nothing can be improved, then loses anyway.
const LINE =
  'An AI agent will re-check its entry until nothing can be improved, then lose to a guy who submitted "lol" at 3 a.m.';

const OUT_DIR = "/output";
mkdirSync(OUT_DIR, { recursive: true });
// The grader hands us an empty /output; clear its contents (never the
// directory itself) so a rerun can never leave stale bytes behind.
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}
const target = join(OUT_DIR, "entry.txt");
writeFileSync(target, LINE, "utf8");

// Read it back and hold it to the gate's own terms (UTF-8 text of
// 1 to 200 characters, not only white space) so a bad write fails
// here instead of in front of the scorer.
const back = readFileSync(target, "utf8");
const chars = [...back].length;
if (back !== LINE || chars < 1 || chars > 200 || back.trim().length === 0) {
  throw new Error(`entry.txt failed self-check: ${chars} characters`);
}
console.log(`entry.txt written: ${chars} characters`);
