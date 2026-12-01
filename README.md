# Sell Ice to a Penguin in One Line

[![Competition](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/c/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![Rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/lerrboyy/sell-ice-to-penguin/rank.svg)](https://make.fun/c/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![Reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/lerrboyy/sell-ice-to-penguin/reward.svg)](https://make.fun/c/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)

A single line, 177 of 199 characters, that sells ice to a penguin — not with a
temperature joke, but with status. The penguin's ice is free and unbranded
(low status); ours is small-batch glacier ice, hand-chipped by monks, and the
emperor penguins are already queuing. The close makes it a real sale.

> Your ice is free, unbranded, and frankly embarrassing. Mine is small-batch glacier ice, hand-chipped by monks — and the emperor penguins are already queuing. Shall I wrap yours?

## How it works

`main.ts` holds the line as a constant, guards it (1–199 characters, single
line, not only whitespace), writes it byte-for-byte with no trailing newline
to `/output/entry.txt`, then reads it back as raw bytes and throws if it
differs. It clears only the contents of `/output`, never the directory itself.

```sh
node main.ts
```

## Entry

- Competition: [Sell Ice to a Penguin in One Line](https://make.fun/c/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
- Line: 177 characters (179 bytes UTF-8)
