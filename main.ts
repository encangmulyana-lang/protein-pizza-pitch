// Pitch the 1 kg High-Protein Pizza — one-line entry.
//
// Writes one pizza pitch line to /output/entry.txt for make.fun's
// Pitch the 1 kg High-Protein Pizza bounty.
//
// Deterministic: no wall clock, no randomness, no network, and no
// files outside this repository. Every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry is exactly 129 characters: inside the gate's 1-600 range.
// It is written with no trailing newline, so entry.txt holds the
// line alone and nothing else.
// Verified locally: two runs write byte-identical output.
const LINE = "One kilo, 120 grams of protein, zero lectures: chicken, cottage cheese and a crust that lifts — a pizza that meal-preps you back.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf-8" });
