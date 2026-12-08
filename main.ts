import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, one excuse for arriving late: the stock traffic excuse,
// twisted into something new, still believable out loud.
const entry =
  "My GPS said ten minutes, my car said otherwise, and the traffic light and I are no longer speaking.";

if (entry.trim().length < 1 || entry.length > 140) {
  throw new Error(`entry length ${entry.length} outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
