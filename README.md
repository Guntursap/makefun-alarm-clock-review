# makefun-alarm-clock-review

[![make.fun](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)
[![make.fun rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/Guntursap/makefun-alarm-clock-review/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)
[![make.fun reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/Guntursap/makefun-alarm-clock-review/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)

A one-line alarm clock review for the make.fun bounty: the funniest one-line alarm clock review, in under 140 characters.

## Run

Requires Node.js 22+ (standard library only, no dependencies).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/alarm-review node main.ts
```

This writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and prints it to stdout. `validate()` enforces a non-empty, single-line entry strictly under 140 characters and throws otherwise.
