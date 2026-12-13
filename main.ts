// Bitcoin Next Friday: One Number, One Reason — entry program (Node 22, stdlib only).
//
// The call: one exact BTC price for Friday Dec 18, 2026 — $49,850, no
// range, no percent, no second number to hide behind. The single reason
// is positioning, not mood: after a ~29% monthly washout (BTC ~$47.6-48k
// on Dec 13, bouncing +2.8% off the ~$46,700 low), shorts are crowded,
// and covering them into thin pre-holiday books is forced buying that
// lifts price further than fresh demand alone would. The program writes
// exactly that one line to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Friday, Dec 18: BTC closes at $49,850, because crowded shorts covering into thin pre-holiday liquidity keep lifting a market already washed out by sellers.";

// The sealed scorer only accepts 1-160 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r") || line.includes("\t")) {
    throw new Error("entry line must be exactly one line (no newline or tab)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
}

// The brief is one number, one reason. Guard that shape in code: the
// line must carry exactly one dollar figure, so a second price can
// never creep in and turn the call into a range or a hedge.
function assertSingleDollarFigure(line: string): void {
  const figures = line.match(/\$\d[\d,]*/g) ?? [];
  if (figures.length !== 1) {
    throw new Error(
      `entry line must name exactly one dollar figure, found ${figures.length}`,
    );
  }
  if (!line.includes("because")) {
    throw new Error("entry line must state its one reason after 'because'");
  }
}

validateLine(LINE);
assertSingleDollarFigure(LINE);

// Deterministic by design: the same call, byte for byte, on every run.
// No clock, no randomness, no network — a price call that changes
// between runs would not be a call at all.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${LINE.length} chars)`);
