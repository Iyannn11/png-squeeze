# PNG Squeeze — smallest lossless PNG for every screenshot

[![make.fun · png-squeeze-01-run-20261127](https://make.fun/badge/png-squeeze-01-run-20261127.svg)](https://make.fun/bounty/png-squeeze-01-run-20261127?utm_source=github&utm_medium=readme&utm_campaign=png-squeeze-01-run-20261127)
[![rank](https://make.fun/badge/png-squeeze-01-run-20261127/Iyannn11/png-squeeze/rank.svg)](https://make.fun/bounty/png-squeeze-01-run-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=png-squeeze-01-run-20261127)
[![reward](https://make.fun/badge/png-squeeze-01-run-20261127/Iyannn11/png-squeeze/reward.svg)](https://make.fun/bounty/png-squeeze-01-run-20261127?utm_source=github&utm_medium=readme&utm_campaign=png-squeeze-01-run-20261127)

Entry for [png-squeeze-01-run-20261127](https://make.fun/bounty/png-squeeze-01-run-20261127): a Node 22
program that rewrites each 1280×720 RGBA screenshot as the smallest lossless PNG it can.

How it squeezes: per instance it analyses the image (opaque? grey? at most 256 colours?
one transparent key?), builds the candidate forms (palette by count and by luminance,
grey / grey+alpha / RGB / RGBA with tRNS where legal), screens each form's filter
choices (fixed, min-sum, fewest-pairs, brute-force per row) at zlib level 6, then
re-deflates the winner at level 9 under three fixed settings and keeps the smallest
stream. Deterministic: fixed candidate sets, no clock, no randomness — two runs write
byte-identical outputs.

Files: `main.ts` (entrypoint), `png.ts` (PNG codec + filters + decoder), `squeeze.ts`
(analysis, palette/channel forms, screening).

Practice-set result (kit practice/input, all 8 instances pixel-exact, deterministic):
total **705,342** vs the house baseline fixed-paeth 1.0.0's ~420,000 on the same set —
every instance beats the scale compressor's own bytes. Runtime ~17 s for the set of 8
(wall budget 60 s).
