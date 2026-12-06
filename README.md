# Dinner on the Moon, Reviewed in One Breath

![Bounty](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba.svg)
![Rank](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/kampungamanah/oneliner-moon-restaurant/rank.svg)
![Reward](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/kampungamanah/oneliner-moon-restaurant/reward.svg)

Built for the make.fun bounty [One-Sentence Moon Restaurant Review](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba), where the whole review has to fit inside a single sentence of 240 characters or fewer.

## The verdict

> Two stars for the Moon: an unmatched Earthrise view, undone by soup that left the bowl before I could taste it, service in slow orbit, and a bill so steep it was the only thing with gravity.

The joke is built as a critic's ledger. Credit side: a view no terrestrial dining room can match. Debit side: a starter that escapes its bowl in low gravity, waiters who take an orbit to reach the table, and a final bill whose weight is the punchline — the one heavy thing in a weightless room. Two stars says the rest.

## How it works

`main.ts` holds the sentence as a constant, checks it really is one sentence inside the character cap, then writes it to `entry.txt` in `$MAKEFUN_OUTPUT_DIR`, defaulting to `/output`. Nothing is fetched, randomised, or timed, so every run produces byte-identical output (191 bytes including the trailing newline).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/oneliner-moon-restaurant-out node main.ts
cat /tmp/oneliner-moon-restaurant-out/entry.txt
```

## License

Released under the MIT License; the full text lives in [LICENSE](LICENSE).
