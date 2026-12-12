# The Funniest One-Line Excuse for Being Late

[![make.fun · u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/iskananik92-hub/funniest-one-line-excuse-late/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/iskananik92-hub/funniest-one-line-excuse-late/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)

A make.fun bounty entry: a small Node 22 program (TypeScript as-is, no
dependencies, no network) that writes one excuse line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The line was
chosen from eight drafted candidates by pairwise comparison on funniness,
human feel, originality, and dry specificity — see `candidates.txt`.

## The excuse

> Sorry, I waved back at a stranger for six minutes because, by then, stopping felt ruder than being late.

104 characters, single line (gate: 1–120 characters).

## How to run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

`main.ts` validates the entry before writing and throws if it is blank,
over 120 characters, or contains newline/control characters.

## License

MIT — see `LICENSE`.
