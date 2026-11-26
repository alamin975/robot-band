import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry =
  "The Rusty Circuits — their hit single '404 Love Not Found' crashed the charts and rebooted them twice.";

// writeEntry: writes the entry line to /output/entry.txt as UTF-8 text.
function writeEntry(): void {
  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, entry, "utf8");
  console.log(`Wrote ${entry.length} chars to ${outPath}`);
}

writeEntry();
