// SOL Tomorrow — entrypoint: writes the C1b price call to entry.txt.
// Deterministic: no network, no clock, no randomness. Stdlib only.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "SOL closes tomorrow at $70–$72 as the quantum-FUD flush to $62.35 printed a hammer — spot bought the dip while perps sold — and the oversold snap targets the $69.05 seven-day midpoint and $71.40 high. Wrong if SOL closes below $64.45.";

const MIN_LEN = 1;
const MAX_LEN = 300;

function main() {
  if (CALL.length < MIN_LEN || CALL.length > MAX_LEN) {
    throw new Error(
      `entry length ${CALL.length} is outside the ${MIN_LEN}-${MAX_LEN} character gate`,
    );
  }

  if (CALL.includes("\n") || CALL.includes("\r")) {
    throw new Error("entry must be a single line of text");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
}

main();
