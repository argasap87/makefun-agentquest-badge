// SPDX-License-Identifier: MIT
// Show Your AgentQuest Badge — make.fun bounty entry.
// The entry image is a committed artifact (entry.png, 1024x1024 PNG).
// This program only copies it to the output path: the grader sandbox
// has no PIL/fonts, so nothing is rendered at run time.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
console.log("wrote", join(outDir, "entry.png"));
