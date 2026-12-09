// The One-Sentence Debugging Rule — entry program (v3).
// Writes the single debugging rule to /output/entry.txt, after
// checking it against the gate: one sentence, 1-200 characters.
// Trailing whitespace is trimmed so the file holds exactly the rule.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RULE =
  "When a bug only bites in production, stop rereading code and diff the environments instead: same input, same version, different machine — the lie lives in the gap.";

// Gate self-check: exactly one sentence, within the 1-200 character band.
const text = RULE.trim();
const sentenceCount = text.split(".").filter((part) => part.trim().length > 0).length;
if (sentenceCount !== 1) {
  throw new Error(`expected one sentence, found ${sentenceCount}`);
}
if (text.length < 1 || text.length > 200) {
  throw new Error(`rule is ${text.length} characters, outside the 1-200 band`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} characters to ${join(outDir, "entry.txt")}`);
