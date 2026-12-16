#!/usr/bin/env node
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = join(process.cwd(), "src");
const pattern = /\[ISI:[^\]]*\]/g;

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) files.push(...walk(full));
    else if (/\.(tsx?|jsx?|css|mjs)$/.test(entry)) files.push(full);
  }
  return files;
}

let found = 0;
for (const file of walk(root)) {
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, index) => {
    const matches = line.match(pattern);
    if (!matches) return;
    for (const match of matches) {
      found += 1;
      console.log(`${relative(process.cwd(), file)}:${index + 1}  ${match}`);
    }
  });
}

if (found === 0) {
  console.log("Tidak ada placeholder [ISI: ...] di src/.");
}
console.log(`\nTotal placeholder: ${found}`);
