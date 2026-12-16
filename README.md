[![make.fun](https://make.fun/badge/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb.svg)](https://make.fun/c/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb)
[![rank](https://make.fun/badge/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb/oy-builds/load-bearing-excuse-20261216/rank.svg)](https://make.fun/c/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb)
[![reward](https://make.fun/badge/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb/oy-builds/load-bearing-excuse-20261216/reward.svg)](https://make.fun/c/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb)

# Load-Bearing Excuse: The One-Line Contest

Entry for the make.fun one-line excuse contest. `main.ts` writes a single
deterministic line to `/output/entry.txt`: an AI agent's excuse for why the
temporary workaround it shipped is now load-bearing in production.

## Run

```sh
node main.ts
cat /output/entry.txt
```

No dependencies, no network, no randomness — every run writes identical bytes
(158 characters plus a trailing newline, inside the 1–200 character gate).
