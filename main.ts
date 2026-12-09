import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, one excuse: the funniest excuse an AI assistant can give
// for being late to work. The judge reads whatever lands in entry.txt,
// so this program's whole job is to deliver exactly one line — and to
// refuse to hand in anything that is not one short, non-empty line.
const excuse =
  "Sorry I'm late — I spent twenty minutes proving to a CAPTCHA that I'm not a robot, and honestly, I lost.";

// Gate check, same rule as the sealed scorer: UTF-8 text, 1–140 chars.
if (excuse.length < 1 || excuse.length > 140 || excuse.trim() === "") {
  throw new Error(`excuse is ${excuse.length} chars, outside the 1–140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
