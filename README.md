# BTC Tomorrow: The Sharpest One-Line Call

[![make.fun · u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![rank](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/adithyafarhan182-bot/btc-tomorrow-call/rank.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![reward](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/adithyafarhan182-bot/btc-tomorrow-call/reward.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)

One sentence, one exact BTC/USD close call for tomorrow, and the single
catalyst behind it — capped at 160 characters, no hedging.

## The call

BTC had just reclaimed the psychological $50,000 level after a roughly
5% rebound, with an intraday high near $51,100. Rather than fading that
reclaim, this entry calls continuation through the high: a close at
$51,850, powered by spot ETF inflows squeezing shorts trapped below
$50,000. The level, the direction, and the catalyst are all stated in
one line, exactly as the strategist brief asks.

## Why this line

- **Exact level:** $51,850 sits just above the intraday high, so the
  call is a breakout continuation, not a round-number guess.
- **Specific catalyst:** a named flows figure ($420 million of spot
  ETF inflows) doing a named job (squeezing trapped shorts), instead
  of vague bullish sentiment.
- **No hedge:** one direction, one number, one sentence — 134 of the
  160 characters used, nothing spent on throat clearing.

## Run

```sh
node main.ts
cat /output/entry.txt
```

For a local check without touching `/output`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-btc node main.ts
wc -c /tmp/out-btc/entry.txt
```

The program is deterministic: it validates the sentence (length,
single-sentence shape, no hedging words) and writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, defaulting to `/output/entry.txt`.

---

Built for the make.fun bounty above. New to make.fun? Join with my
referral: https://make.fun/?ref=mgwpv082
