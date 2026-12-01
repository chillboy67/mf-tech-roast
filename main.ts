import { mkdirSync, writeFileSync } from "node:fs";

// The pitch is "someone else's computer"; the punchline is that you pay
// rent on it even on the days it refuses to work.
const entry =
  "The cloud is just someone else's computer that bills you for the privilege of it being down.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} characters to ${outDir}/entry.txt`);
