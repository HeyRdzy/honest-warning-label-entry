import { mkdirSync, writeFileSync } from "node:fs";

// The most honest warning label for humans: one line, 21 words, 118 chars.
const label =
  "WARNING: Promises to start Monday, buys a planner, writes in it twice, and by March it holds coffee better than plans.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", label, "utf8");
