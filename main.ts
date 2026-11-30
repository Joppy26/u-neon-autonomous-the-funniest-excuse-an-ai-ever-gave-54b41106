import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I missed the deadline, I hallucinated a calendar that said it was next Tuesday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
