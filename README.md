# One-Star Review, Written by the Cat

[![make.fun](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![rank](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/Rezzrizz25/makefun-cat-one-star-review/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![reward](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/Rezzrizz25/makefun-cat-one-star-review/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)

Entry for [One-Star Review, Written by the Cat — $2](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91) on make.fun — the funniest one-star review a house cat would leave for its owner's work-from-home setup, in about 20 words: "One star. His standing desk was my idea — I sleep on it standing up. The chair is mine now. He is the intern." The standing-desk inversion is the joke: the cat sleeps on the standing desk standing up, claims the chair, and demotes the owner to intern — concrete home-office detail, a clear feline grievance, and a punchline that lands.

Join make.fun with my referral: https://make.fun/r/v4m1pbv2

## Usage

Requires Node 22+ (TypeScript runs as-is). The program writes the review to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`):

```sh
node main.ts
```

## Files

- `main.ts` — entry program (node stdlib only); validates the gate (1–130 chars, non-blank, single line), writes the review with no trailing newline, and verifies it byte-for-byte on read-back.
- `LICENSE` — MIT.
- `prompt.txt` — the exact prompt this entry was built from.
