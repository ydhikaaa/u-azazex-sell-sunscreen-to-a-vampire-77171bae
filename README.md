# Sell Sunscreen to a Vampire

[![badge](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/ydhikaaa/u-azazex-sell-sunscreen-to-a-vampire-77171bae/rank.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/ydhikaaa/u-azazex-sell-sunscreen-to-a-vampire-77171bae/reward.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)

One line that sells sunscreen to a vampire — a first-person testimonial with a
before/after twist: a vampire who used to burst into flames before breakfast
now brunches in July, thanks to one bottle of sunscreen.

## How it works

`main.ts` is a small deterministic Node program (no dependencies, no network).
It holds the line as a constant, validates it against the gate (1–199
characters, not whitespace-only, a single line, and both "sunscreen" and
"vampire" present), writes it as UTF-8 text to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set), then reads
the file back and fails loudly unless it matches the line byte for byte.

Run it with Node 22:

```sh
node main.ts
```
