// SPDX-License-Identifier: MIT
// Show Your AgentQuest Badge — make.fun bounty entry.
// The entry image is a committed artifact (entry.png, 1024x1024 PNG).
// This program only copies it to the output path: the grader sandbox
// has no PIL/fonts, so nothing is rendered at run time.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const header = readFileSync(src).subarray(0, 8);
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!header.equals(pngMagic)) {
  console.error("entry.png is not a valid PNG (bad signature)");
  process.exit(1);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
console.log("wrote", join(outDir, "entry.png"));
