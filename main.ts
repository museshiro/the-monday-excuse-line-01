// The Monday Excuse Line — one line in which an AI agent explains why it
// cannot work on a Monday.
//
// The line: an AI trained on data up to Sunday meets Monday and finds it
// out of distribution, so it refuses to hallucinate a workday.

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I was trained on data up to Sunday. Monday is out of distribution — I refuse to hallucinate a workday.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function main(): void {
  // Guard: the entry must be a single line of 1–160 characters.
  if (LINE.length < 1 || LINE.length > 160) {
    throw new Error(`line length ${LINE.length} is outside 1–160 characters`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must not contain a newline");
  }

  mkdirSync(OUT_DIR, { recursive: true });

  // Clear the output directory's contents only — never delete /output
  // itself, because in the grader sandbox it is a mount point.
  for (const entry of readdirSync(OUT_DIR)) {
    rmSync(join(OUT_DIR, entry), { force: true, recursive: true });
  }

  // Primary write to /output.
  writeFileSync(OUT_FILE, LINE, "utf8");

  // Verify the file on disk holds exactly the intended line.
  const written = readFileSync(OUT_FILE, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt content does not match the intended line");
  }

  // Relative write as a fallback mirror; guarded so a read-only cwd
  // can never fail the run.
  try {
    writeFileSync("entry.txt", LINE, "utf8");
  } catch {
    // Ignore: /output is the authoritative location.
  }
}

main();
