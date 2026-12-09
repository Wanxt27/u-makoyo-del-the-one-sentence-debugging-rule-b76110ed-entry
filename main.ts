// The One-Sentence Debugging Rule — entry program (v1).
// Writes the single debugging rule to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const RULE =
  "When a bug only bites in production, stop rereading code and diff the environments instead: same input, same version, different machine — the lie lives in the gap.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, RULE, "utf8");
