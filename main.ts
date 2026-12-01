// Placard from 3026 — writes the museum wall card to /output/entry.txt.
// Final: an air fryer. The joke is tighter than the cable draft — bought
// to replace the oven, used only to reheat food already cooked in the
// oven — and every detail (countertop box, hot air alone) is specific
// to the real 2026 object, held in a flat curatorial voice.
import { mkdirSync, writeFileSync } from "node:fs";

const placard =
  "Air Fryer, 2026: a countertop box that cooked food with hot air alone, bought to replace the oven and used almost exclusively to reheat food its owner had already cooked in the oven.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", placard + "\n", "utf8");
