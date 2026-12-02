import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line that sells sunscreen to a vampire — at most 199 characters.
const ENTRY =
  "Stakes couldn't kill you. Silver couldn't kill you. Four hundred years of slayers couldn't kill you. But one sunny picnic with your girlfriend will — SPF 100, because eternity deserves a day off.";

// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1–199
// characters, not only white space. Fail loudly instead of writing an
// entry the sealed scorer would reject.
function validateEntry(text: string): void {
  const chars = [...text].length;
  if (text.trim().length === 0) {
    console.error("entry.txt rejected: entry is blank or only whitespace");
    process.exit(1);
  }
  if (chars < 1 || chars > 199) {
    console.error(
      `entry.txt rejected: entry is ${chars} characters, must be 1–199`,
    );
    process.exit(1);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
validateEntry(ENTRY);
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Self-check the file as written, not just the in-memory string.
validateEntry(readFileSync(outPath, "utf8"));
