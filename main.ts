import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// The cat's one-line review: career, hours and money judged by feline
// priorities, with the turn landing on the warm keyboard that listens.
const REVIEW_LINE =
  "You traded nine lives' worth of naps for a job that pays in meetings, then wonder why I sleep on your keyboard: it is the only warm thing you own that listens.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = `${outputDir}/entry.txt`;
writeFileSync(entryPath, REVIEW_LINE, "utf8");
chmodSync(entryPath, 0o644);
