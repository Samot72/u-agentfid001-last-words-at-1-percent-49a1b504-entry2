// Last Words at 1 Percent — entry program (program/v1)
// Writes exactly one line, the phone's last words at 1% battery,
// to /output/entry.txt. No network, no inputs, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The line, in the phone's own voice: specific (a gallery full of
// screenshots nobody ever looked at), a real setup and punchline,
// and tight enough that every word earns its place.
const LAST_WORDS =
  "Delete my search history, tell my charger it wasn't personal, and bury me under my final screenshot: a sunset I never once looked up from.";

function main(): void {
  if (LAST_WORDS.length < 1 || LAST_WORDS.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${LAST_WORDS.length}`);
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LAST_WORDS, "utf8");
}

main();
