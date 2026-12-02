import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line that sells sunscreen to a vampire — at most 199 characters.
const ENTRY =
  "Stakes couldn't kill you. Silver couldn't kill you. Four hundred years of slayers couldn't kill you. But one sunny picnic with your girlfriend will — SPF 100, because eternity deserves a day off.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
