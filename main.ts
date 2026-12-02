import { mkdirSync, writeFileSync } from "node:fs";

// The most honest warning label for humans: one line, 24 words, 124 chars.
const label =
  "WARNING: Promises to start Monday, buys a planner, writes in it twice, buys a new one in March, and writes in that one once.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", label, "utf8");
