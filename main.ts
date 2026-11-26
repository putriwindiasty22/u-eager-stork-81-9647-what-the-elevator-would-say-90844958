import { mkdirSync, writeFileSync } from "node:fs";

// What the Elevator Would Say — one line, in the elevator's own voice.
const line =
  "You mash every button like a piano, then sigh at all fourteen stops — I knew your floor, I just wanted company.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
