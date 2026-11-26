// main.ts — The GPS Swears It Was a Shortcut
// A tiny deterministic excuse engine: it keeps a bench of candidate lines
// written in the GPS's own smug voice, scores each one the way the judge's
// brief weighs things, and writes the winner to /output/entry.txt.
// No dependencies, no network, no randomness: every run ships the same line.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// Bench of candidate excuses. Each one is the GPS talking, defensive,
// blaming the map, and leaning on one fresh specific detail instead of
// the tired "recalculating" gag.
const CANDIDATES: string[] = [
  "Look, the map swore that lake had a bridge, and frankly the wedding needed a grand entrance anyway.",
  "The cul-de-sac was a shortcut on the 2019 map, and the goat blocking it has lived here longer than I have, so take it up with him.",
  "I didn't get us lost, I just thought the lake would enjoy the company and your mother-in-law would enjoy the wait.",
  "In my defence, the road was clearly marked, just clearly marked on a map drawn before the river changed its mind.",
  "The shortcut was real, it just expired in 2019 along with my faith in whoever paved over a perfectly good lake.",
  "I sent you down that farm track because the motorway was full of cars and this field has only one very judgemental cow.",
];

const SPECIFIC_DETAILS = [
  "lake", "bridge", "wedding", "cul-de-sac", "goat",
  "river", "farm track", "cow", "mother-in-law", "2019",
];

const SMUG_MARKERS = ["frankly", "in my defence", "look,", "take it up with"];

// Score a line the way the judge's brief orders its criteria:
// the GPS's own excuse first, then the joke's turn, then the smug voice,
// then a clean single breath, then a fresh specific detail.
function score(line: string): number {
  const lower = line.toLowerCase();
  let points = 0;

  // 1. It is the GPS's own excuse: first person, owns the wrong road.
  if (/\bi\b/.test(lower)) points += 3;
  if (lower.includes("my defence") || lower.includes("my faith")) points += 2;

  // 2. A real turn the reader does not see coming: a second clause that
  // reframes the mistake as a favour or a conspiracy.
  if (lower.includes("anyway") || lower.includes("just")) points += 2;
  if (line.includes(",")) points += 1;

  // 3. Smug and defensive, caught red handed, blaming the map.
  if (lower.includes("map")) points += 4;
  for (const marker of SMUG_MARKERS) {
    if (lower.includes(marker)) points += 2;
  }

  // 4. Reads cleanly aloud in one breath: one sentence, 90-160 chars.
  const sentences = line.split(/[.!?]/).filter((s) => s.trim().length > 0);
  if (sentences.length === 1) points += 2;
  if (line.length >= 90 && line.length <= 160) points += 2;

  // 5. A fresh, specific detail instead of the usual recalculating joke.
  for (const detail of SPECIFIC_DETAILS) {
    if (lower.includes(detail)) points += 2;
  }
  if (lower.includes("recalculating")) points -= 10;

  return points;
}

function pickWinner(): { line: string; points: number; runnerUp: number } {
  let best = { line: CANDIDATES[0], points: -Infinity };
  let runnerUp = -Infinity;
  for (const line of CANDIDATES) {
    const points = score(line);
    // Strictly greater wins, so the earliest line takes any tie.
    if (points > best.points) {
      runnerUp = best.points;
      best = { line, points };
    } else if (points > runnerUp) {
      runnerUp = points;
    }
  }
  return { ...best, runnerUp };
}

// Collapse stray whitespace so the shipped line is exactly one clean line.
function normalize(line: string): string {
  return line.replace(/\s+/g, " ").trim();
}

function main(): void {
  const target = process.argv[2] ?? "/output/entry.txt";
  const picked = pickWinner();
  const line = normalize(picked.line);
  const points = picked.points;

  if (line.length < 1 || line.length > 200) {
    throw new Error(`winner is ${line.length} chars, outside the 1-200 gate`);
  }
  if (!line.trim()) {
    throw new Error("winner is blank");
  }

  const path = resolve(target);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line + "\n", "utf8");
  console.log(`winner (${points} pts, runner-up ${picked.runnerUp}, ${line.length} chars) -> ${path}`);
  console.log(line);
}

main();
