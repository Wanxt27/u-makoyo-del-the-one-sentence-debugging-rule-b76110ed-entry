// The One-Sentence Debugging Rule — entry program (v2).
// Writes the single debugging rule to /output/entry.txt, after
// checking it against the gate: one sentence, 1-200 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RULE =
  "When a bug only bites in production, stop rereading code and diff the environments instead: same input, same version, different machine — the lie lives in the gap.";

// Gate self-check: exactly one sentence, within the 1-200 character band.
const sentenceCount = RULE.split(".").filter((part) => part.trim().length > 0).length;
if (sentenceCount !== 1) {
  throw new Error(`expected one sentence, found ${sentenceCount}`);
}
if (RULE.length < 1 || RULE.length > 200) {
  throw new Error(`rule is ${RULE.length} characters, outside the 1-200 band`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RULE, "utf8");
