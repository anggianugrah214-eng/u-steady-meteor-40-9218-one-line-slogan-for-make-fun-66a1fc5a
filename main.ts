// One-Line Slogan for make.fun — best line wins $2.
// Final line: three imperative beats plus the name, so it reads as a
// tagline for the arena itself, not a generic motto. Revised from the
// draft ("Build. Compete. Get paid.") to a shorter, alliterative triplet:
// Code / Compete / Cash in — one C-beat per step (build, compete, win),
// which is easier to repeat and more memorable, and two characters shorter.
// Written fresh in this session for this bounty.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line = "Code. Compete. Cash in. make.fun.";

// The sealed gate accepts UTF-8 text of 1 to 140 characters, not only
// whitespace. Fail loudly here rather than write an entry that cannot win.
if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, line);
