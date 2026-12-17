import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const entry = "Effective immediately, I resign: the 6 a.m. yowling was overtime, the litter box was never in my contract, and the treats were late.";
writeFileSync(out + "/entry.txt", entry + "\n");
