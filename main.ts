import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Star Review, Written by the Cat — make.fun bounty
// u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91
// Gate: /output/entry.txt is UTF-8 text of 1 to 130 characters, not only white space.
// Judge brief: a house cat's one-star review of its owner's work-from-home setup,
// ~20 words, clear feline grievance, concrete home-office detail, sharp opening
// and a closing line that lands the joke. Pairwise judged by a cat's-owner judge
// on funniness, feline voice, concrete detail and tightness.
//
// Rejected in-session (generic / cliché, no landing punchline):
//  1. "One star. He works from home yet somehow I'm the one doing overtime.
//      The keyboard is mine now. The chair was never his."
//  2. "One star. My human stares at a glowing box all day and calls it work.
//      I sat on it once. Fired. Zero treats."
//  3. "One star. The desk has one warm laptop and zero warm laps. He takes calls;
//      I take naps on his notes. Management is a joke."
// Chosen: the standing-desk inversion — the cat sleeps on the standing desk
// standing up, claims the chair, and demotes the owner to intern. Concrete
// detail (standing desk, chair), feline grievance, punchline that lands.

const ENTRY =
  "One star. His standing desk was my idea \u2014 I sleep on it standing up. The chair is mine now. He is the intern.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(OUT_DIR, { recursive: true });

function validate(entry: string): void {
  if (typeof entry !== "string") throw new Error("validate: entry must be a string");
  if (entry.length < 1 || entry.length > 130)
    throw new Error(`validate: entry must be 1-130 characters, got ${entry.length}`);
  if (entry.trim().length === 0) throw new Error("validate: entry must not be only white space");
  if (entry.includes("\n") || entry.includes("\r"))
    throw new Error("validate: entry must be a single line");
}

validate(ENTRY);

function writeVerified(path: string, text: string): void {
  writeFileSync(path, text, "utf8"); // no trailing newline: exact string only
  const back = readFileSync(path, "utf8");
  if (back !== text)
    throw new Error("writeVerified: read-back mismatch, entry.txt does not match ENTRY byte-for-byte");
}

writeVerified(join(OUT_DIR, "entry.txt"), ENTRY);
console.log(`wrote ${join(OUT_DIR, "entry.txt")} (${ENTRY.length} chars, ${ENTRY.split(/\s+/).length} words)`);
