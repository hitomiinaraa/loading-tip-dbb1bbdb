// Some thresholds are crossed best with unhurried footsteps.
// A tiny lantern left burning beside a very ordinary doorway.
// It asks for nothing except a moment before the next room opens.
import { mkdirSync, writeFileSync } from "node:fs";

const tip =
  "Tip: Dishes left in the sink overnight do not despawn, they recruit friends while you are offline.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tip + "\n", "utf8");
