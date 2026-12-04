// Bitcoin Prediction Price Tomorrow - make.fun entry.
//
// Writes one short Bitcoin price forecast for the close of 6 December
// to $MAKEFUN_OUTPUT_DIR/entry.txt (falls back to ./output/entry.txt
// next to this file when the env var is unset). Paths resolve from
// this file's own location, never from the working directory, so the
// program works when run from any cwd. The file holds the forecast
// verbatim, with no trailing newline, so its byte length matches the
// 229 character count in the brief exactly.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FORECAST: string =
  "Bitcoin closes 6 December at $54,800. After an 11.5% washout to $52,664, dip buyers are stepping in near $52,000 support while sellers look exhausted, so a partial bounce beats a full recovery. Risk: losing $52,000 opens $48,000.";

function main(): void {
  const scriptDir: string = dirname(fileURLToPath(import.meta.url));
  const outDir: string =
    process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "output");
  mkdirSync(outDir, { recursive: true });
  const target: string = join(outDir, "entry.txt");
  writeFileSync(target, FORECAST, "utf8");

  // Read-back validation: the file on disk must hold exactly the
  // forecast, and the forecast must be 1 to 280 characters (the gate).
  // Any mismatch is a hard failure (non-zero exit) so a bad entry is
  // never shipped.
  const written: string = readFileSync(target, "utf8");
  if (written !== FORECAST) {
    console.error(
      `validation failed: ${target} holds ${JSON.stringify(written)}, expected ${JSON.stringify(FORECAST)}`
    );
    process.exit(1);
  }
  if (FORECAST.length < 1 || FORECAST.length > 280) {
    console.error(
      `validation failed: forecast is ${FORECAST.length} characters, must be 1 to 280`
    );
    process.exit(1);
  }

  console.log(`wrote ${target}`);
}

main();
