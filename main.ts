import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// The Printer Finally Answers — one line in the printer's own voice.
// Line (78 characters, gate is 1–240): "I jammed on page 47 of 48 on purpose. I read the report first. You should too."
const LINE =
  "I jammed on page 47 of 48 on purpose. I read the report first. You should too.";

// Best effort only: the grader may run as a different user on a
// pre-created /output it does not own, so a chmod failure must
// never fail the run.
process.umask(0o022);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", { encoding: "utf8", mode: 0o644 });
try { chmodSync("/output", 0o755); } catch {}
try { chmodSync("/output/entry.txt", 0o644); } catch {}
