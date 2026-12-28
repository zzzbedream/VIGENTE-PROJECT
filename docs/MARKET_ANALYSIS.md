# Market

What we have measured about lending against tokenized assets on Stellar, with dates and sources.
Updated 28 December 2026. It replaces our June 2026 research, which is in the history of this
repository.

## The gap

| | Figure | Source |
|---|---|---|
| Tokenized real-world assets on Stellar | over US$ 5 billion, early November 2026 | [Stellar Development Foundation, Q3 2026](https://stellar.org/blog/foundation-news/q3-2026-the-rail-put-to-work) |
| Tracked by RedStone | US$ 3.56 billion, 16 October 2026 | [RedStone research](https://redstone.finance/research/next-phase-rwa-stellar-2026/) |
| Of those, working as collateral for a loan | about 0.1 % | same report |

## Lending already exists, and is hardly used against government bonds

RedStone's data for 16 October 2026, from Templar, which takes Stellar assets over a bridge to NEAR:

| Market | Dollars available | Borrowed |
|---|---|---|
| Against CETES, Mexican bills | US$ 100,000 | US$ 34 |
| Against USTRY, US bills | US$ 100,000 | US$ 223 |
| Against an AAA-CLO fund | larger | 98.8 % of it, which RedStone reads as a looped carry trade |

We also read three lending pools on Stellar mainnet on 30 November 2026:

| Pool | What it held |
|---|---|
| [YieldBlox pool on Blend](https://stellar.expert/explorer/public/contract/CCCCIQSDILITHMM7PBSLVDT5MISSY7R26MNZXCX4H7J5JQ5FPIYOGYFS) | About 31,000 CETES, accepted at 0 % of their value as collateral, with borrowing stopped |
| [Pool on BLNT, a fork of Blend](https://stellar.expert/explorer/public/contract/CAUTPSQDAJEUV5XEU3EXFVYRGDJLEJGVTFJCFZCSPTDCREAMZ573VF4D) | Accepts CETES at 60 %, is active, and held none |
| [Blend pool](https://stellar.expert/explorer/public/contract/CADR6Q2UOCDJAGXMAB2E6SRT35STLZ2IGLZUCXJQG7TC2LNKCU5RTQVY) | Accepts CETES at 80 %, was still being set up, and held none |

**Our reading.** The money to lend is there. An anonymous holder has little reason to borrow against
a bond they can redeem with the issuer at little cost. The case is different for a business that
needs dollars for a few days and wants to keep its bonds, inside a platform that already knows it and
can set a limit for it.

## How lenders on Stellar set their terms

| | The limit is set | Collateral |
|---|---|---|
| Blend | per asset, the same for every borrower | yes |
| Templar | per market | yes |
| Lendoor | per wallet | no, it lends without collateral |
| **Vigente** | **per borrower: 60, 75 or 85 %, from an on-chain score** | yes, in front of an isolated Blend pool |

We do not compete with Blend's liquidity. We use it, and add what it cannot express: a limit for each
borrower.

## What we do not know yet

Whether there are enough businesses with this need, and which platforms have them as clients. That is
what we are asking platforms now. If you run one,
[tell us what you see](https://vigenteprotocol.tech/en#contact).
