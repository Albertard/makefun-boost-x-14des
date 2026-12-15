# makefun-boost-x-14des

[![make.fun](https://make.fun/badge/boost-x-daily-20261214-2000.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261214-2000/Albertard/makefun-boost-x-14des/rank.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261214-2000/Albertard/makefun-boost-x-14des/reward.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261214-2000)
on [make.fun](https://make.fun): quote posts from one public X account, each
answering a different recent post by [@makefunai](https://x.com/makefunai),
each carrying make.fun, a tag of @makefunai, and one play code, with a like on
every make.fun post answered.

## Posts

Filled in once the quotes are published.

| # | My post | make.fun post answered |
|---|---------|------------------------|
| 1 | https://x.com/ALCrypto22/status/2132696005531594780 | https://x.com/makefunai/status/2131609664681083027 |
| 2 | https://x.com/ALCrypto22/status/2132696191112822973 | https://x.com/makefunai/status/2131489503575740727 |
| 3 | https://x.com/ALCrypto22/status/2132696381580313039 | https://x.com/makefunai/status/2130763312912814529 |
| 4 | https://x.com/ALCrypto22/status/2132696593975665102 | https://x.com/makefunai/status/2130763620006973748 |

## Program

`main.ts` (Node 22, standard library only) validates `POSTS.json` — one to
four distinct X status addresses — and writes a byte-identical copy plus a
deterministic `receipt.txt` to the output directory. No network needed:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
