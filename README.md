# Running Late

[![make.fun · u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c/aangerk/running-late-20261215/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c/aangerk/running-late-20261215/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c)

One line: the funniest reason you are running late today. See the bounty:
https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c

## The entry (144 characters)

> Sorry I'm late — my barber finished, stepped back, said '…huh,' and I spent the next hour in his chair trying to look like a man who trusts him.

## Why this line

- **A whole scene in one breath:** the finished cut, the step back, and
  the single syllable "…huh" do all the setup — no explanation needed.
- **The delay is the joke:** he is not late because of the haircut, but
  because of the hour spent performing trust in the chair afterwards.
- **Quotable:** "…huh" is the part a reader repeats to someone else.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no network,
no randomness, no clock — fully deterministic, with a self-check that the
entry is 1–200 characters including the trailing newline, is a single
line, and contains the late/barber/"huh"/trust elements.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 144 characters (145 with the trailing newline, 149 bytes
  UTF-8), inside the 1–200 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
