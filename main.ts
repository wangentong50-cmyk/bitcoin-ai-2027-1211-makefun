import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// A dated, checkable call: agents transact, humans still approve.
const deadline = "By 31 December 2027,";
const claim = "AI agents will spend more Bitcoin machine-to-machine than humans spend that year,";
const hedge = "yet most will still ask a human before moving it.";
const entry = `${deadline} ${claim} ${hedge}`;
// Gate: one line, 1-200 chars, naming both Bitcoin and AI agents with a date.
for (const term of ["2027", "Bitcoin", "AI agents"]) if (!entry.includes(term)) throw new Error(`gate: missing ${term}`);
if (entry.length < 1 || entry.length > 200 || entry.includes("\n")) throw new Error(`gate: ${entry.length} chars outside 1-200`);
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${entry.length} chars to ${out}`);
