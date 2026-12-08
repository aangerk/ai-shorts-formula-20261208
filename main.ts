// ai-shorts-formula-20261208
// Best AI Shorts Formula — Lock Hook, Caption & Retention
// make.fun bounty u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
//
// Writes the formula (<=280 chars, per the gate) to /output/entry.txt.
// Deterministic: no network, no randomness, no clock — the entry text is a
// fixed string literal. Run it twice and /output/entry.txt is byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";

// The formula, applied beat by beat to the example Short
// "I Let My AI Farm a Testnet While I Slept" (30 s, faceless, 9:16).
const ENTRY =
  "30s FORMULA. HOOK 0-2s: 06:00 alarm + 'My AI earned while I slept?' loop: how much? CAPTIONS: word-by-word bold white, yellow $/nums, low third, 2 words/frame. BEATS: 8s 02:00/3:30/5:00 moves, 18s re-hook, 25s payoff + 'tomorrow?' loop. TOOLS: CapCut+ElevenLabs v3, 9:16 30fps.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
