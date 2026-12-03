// Copies entry.txt (a 10-minute breakfast recipe) to the grader's output dir (MAKEFUN_OUTPUT_DIR, default /output).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entry = readFileSync(join(botDir, "entry.txt"), "utf-8");
writeFileSync(join(outDir, "entry.txt"), entry);
