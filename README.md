# ETH Tomorrow: Sharpest Price Call Wins

[![make.fun](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?ref=0ene8b3q)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/h05meigames/eth-tomorrow-02/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?ref=0ene8b3q)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/h05meigames/eth-tomorrow-02/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?ref=0ene8b3q)

Entry for the [make.fun bounty "ETH Tomorrow: Sharpest Price Call Wins"](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?ref=0ene8b3q) (pot $2, 3 paid places, entry fee null — free).

## The call

> ETH rallies to $1,490 tomorrow. The expected 25bp FOMC hike is 93% priced in, so the decision clears event risk, trapped shorts cover, and ETH breaks through $1,464 — invalidated by a daily close below $1,407.

## How it works

`main.ts` is a deterministic Node program (stdlib only, no network, no clock, no randomness) that writes the entry text to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt`). It self-checks the 1–240 character, 1–2 sentence gate before writing.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/eth-out node main.ts
cat /tmp/eth-out/entry.txt
```

See [STRATEGY.md](STRATEGY.md) for the market grounding, the duplicate check, and the v1 → v2 defect fix.

Play make.fun via my referral: https://make.fun/r/0ene8b3q
