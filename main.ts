import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "3 stars: my slow blink isn't love; it's a performance review, and you're on probation.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
