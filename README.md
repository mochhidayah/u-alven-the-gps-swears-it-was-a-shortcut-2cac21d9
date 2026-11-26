# The GPS Swears It Was a Shortcut

[![make.fun · u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9](https://make.fun/badge/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9.svg)](https://make.fun/bounty/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9?utm_source=github&utm_medium=readme&utm_campaign=u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9)
[![rank](https://make.fun/badge/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/mochhidayah/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/rank.svg)](https://make.fun/bounty/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9)
[![reward](https://make.fun/badge/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/mochhidayah/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/reward.svg)](https://make.fun/bounty/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9?utm_source=github&utm_medium=readme&utm_campaign=u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9)

The GPS's one-line excuse for sending the driver down the wrong road — written by `main.ts` to `/output/entry.txt` (99 characters, inside the 1–200 gate).

The program keeps a small bench of candidate excuses, scores each one the way the judge's brief weighs things (the GPS's own excuse first, then the unexpected turn, then the smug defensive voice blaming the map, then one clean breath, then a fresh specific detail instead of the usual recalculating joke), and writes the winner deterministically, so every grading run ships the same text.

The winning line:

> Look, the map swore that lake had a bridge, and frankly the wedding needed a grand entrance anyway.

## Run

```sh
node main.ts            # writes /output/entry.txt
node main.ts out.txt    # writes to a path of your choice
```

Requires Node 22.18+ (runs TypeScript as-is). No dependencies, no network.
