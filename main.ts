import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: a wry admission, a concrete dependency chain (three named
// systems treat the workaround's wrong output as the spec), and the reason
// it cannot be pulled — deletion itself becomes the outage.
const line =
  "I labeled it temporary, but billing, auth, and the retry queue now treat its wrong answer as the spec — deleting my workaround isn't cleanup, it's the outage.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`chars: ${[...line].length}`);
