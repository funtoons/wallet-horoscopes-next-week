import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "This week your stranded dust totals $4.17; Friday's rescue costs only $6.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
