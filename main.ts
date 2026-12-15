import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, judged on humor first and originality second.
// Mechanism: escalating credentials (tests, scan, review) collapse into a
// single named user — the one test case no pipeline can simulate.
const line =
  "Our Friday deploy passed 4,000 tests, a security scan, and code review, then production introduced test 4,001: one user named Kevin.";

function validate(candidate: string): string {
  const trimmed = candidate.trim();
  // Count Unicode code points, not UTF-16 units, so the 1-140 gate
  // measures characters the way a reader (and the judge) sees them.
  const characterCount = [...trimmed].length;
  if (characterCount < 1 || characterCount > 140) {
    throw new Error(
      `Line must be 1-140 characters, got ${characterCount}.`,
    );
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("Line must be a single line with no line breaks.");
  }
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(trimmed)) {
    throw new Error("Line must not contain control characters.");
  }
  return trimmed;
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const entry = validate(line);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf-8");
