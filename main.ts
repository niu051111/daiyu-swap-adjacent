import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input).find((entry) => entry.endsWith(".in"));
const text = readFileSync(join(input, name), "utf8");
const lines = text.split("\n").map((line) => {
  const chars = [...line];
  for (let i = 0; i + 1 < chars.length; i += 2) {
    [chars[i], chars[i + 1]] = [chars[i + 1], chars[i]];
  }
  return chars.join("");
});
writeFileSync(join(output, name.replace(/\.in$/, ".out")), lines.join("\n"));
