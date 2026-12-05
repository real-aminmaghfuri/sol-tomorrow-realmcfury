// Swap D1 ini diputuskan SuperLead pukul 11:45 WIB setelah thesis lama runtuh.
// SOL menutup 4 Des di $57,61 — jauh di bawah invalidasi $64,45 dan low hammer $62,35.
// Bitcoin ikut terseret ke $41.679 dalam flush yang sama, sementara magnet likuidasi menanti di $54,56.

import * as fs from "node:fs";
import * as path from "node:path";

const CALL =
  "SOL closes tomorrow at $53–$56 as the $60 yearly low broke in a $2.29 billion liquidation cascade, Bitcoin fell to $41,679, and quantum fear still caps every rebound. Wrong if SOL closes above $60.";

function main(): void {
  if (CALL.length < 1 || CALL.length > 300) {
    throw new Error("Call must be between 1 and 300 characters.");
  }
  if (CALL.includes("\n") || CALL.includes("\r")) {
    throw new Error("Call must be a single line.");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), CALL, "utf8");
}

main();
