// Drama Queen Houseplant — writes one dramatic line in the voice of a
// neglected houseplant to /output/entry.txt (deterministic: same bytes
// every run).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Eleven days without water, and today I caught the human watering the plastic plant — the plastic one — while I audition for a raisin.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
