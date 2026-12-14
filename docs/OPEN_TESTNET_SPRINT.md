# Open testnet — sprint plan and acceptance criteria

**Status, 14 December 2026:** the 15 December start depended on funding that was not approved.
The part of the plan that needs no funding runs now, and its proof will be logged in the
[changelog](#changelog) below. Weeks 1 to 4 will be dated here before they start. Testnet only,
no real funds.

**Goal:** a developer outside our team goes from an empty testnet account to a repaid loan — and a
higher limit — using only a public guide. Today nobody can do that, our team included.

The acceptance criteria below are written before the work starts, on purpose: each one can be
checked by someone outside the team with a transaction hash, a command or a URL.

## How this differs from other lenders on Stellar

| | terms are set | collateral |
|---|---|---|
| a Blend pool | per asset: every borrower gets the same collateral factor for the same asset | yes |
| Templar, on NEAR, with Stellar assets bridged | per market | yes |
| Lendoor | per wallet, as a credit limit | none: it lends unsecured |
| Vigente | per borrower: a loan-to-value of 60, 75 or 85 % read from an on-chain reputation badge | yes, in front of an isolated Blend pool |

Vigente does not compete with Blend's liquidity: it sits in front of a Blend pool and adds what
the pool cannot express, a loan-to-value per borrower. On testnet, two accounts with identical
collateral, in the same block and on the same contract, can borrow in the exact ratio of their
tiers, 8500 to 7500 ([README](../README.md#reputation-actually-changes-the-credit)). For
issuer-controlled assets it also enforces per-asset and per-user caps, and its price feed reverts
rather than use a price it cannot validate.

Lending against tokenized bonds from Stellar is already offered, and almost nobody uses it. In RedStone's data for 16 October 2026, Templar had US$ 100,000 of USDC supplied in each of
its CETES and USTRY markets, with US$ 34 and US$ 223 borrowed, while its larger market against an
AAA-CLO fund was 98.8 % borrowed
([RedStone research](https://redstone.finance/research/next-phase-rwa-stellar-2026/)). An
anonymous holder has little reason to borrow against a bond it can redeem with the issuer at
little cost. Credit against these bonds can make sense inside a platform that knows the borrower
and sets a limit for it: for example, a business that keeps its treasury in tokenized bonds and
needs dollars for a few days. Whether such borrowers exist is what we are asking platforms now;
this sprint gives them something to test.

## Where it stands — measured 1 December 2026, 01:45 UTC

| | today | how it was read |
|---|---|---|
| collateral prices | only USDC, the debt asset, prices. CETES returns no price (error `#5`) because the testnet FX feed stopped publishing the Mexican peso; XLM fails with an untyped error; the test vault share returns `#23` | read-only simulations of `lastprice` on the pool's oracle `CCG6EAGO…FQH4` |
| new loans | none can be opened until collateral pricing is restored | follows from the row above |
| onboarding | a new account cannot get a badge that gives it a limit: the badge requires 30 days of account age, and the web app scores on a 0–100 scale while the lowest tier needs 300 | `get_min_wallet_age` on the badge; the web app's scoring code |
| scoring | the mint endpoint signs the score and account age that the client sends | `web/src/app/api/mint-v3/route.ts` |
| reputation loop | repaying a loan does not change the score yet | README, "What does not exist yet" |
| integration | no SDK, example or guide; deposit, borrow and repay are contract calls | README |

## What the sprint adds

```mermaid
flowchart LR
  dev["Outside developer<br/>new testnet account"]
  score["Score service<br/>score and account age<br/>computed server-side"]
  drip["Test-collateral drip<br/>test CETES"]
  sdk["TypeScript SDK<br/>and one-command example"]
  badge["vigente-badge<br/>3-of-5 signed score"]
  ctrl["margin-controller v4<br/>LTV by score tier"]
  pool["Isolated Blend pool<br/>USDC debt"]
  oracle["SEP-40 aggregator<br/>pool oracle slot"]
  dev -->|"1 test badge"| score
  score -->|"signed mint"| badge
  dev -->|"2 collateral"| drip
  dev -->|"3 deposit, borrow, repay"| sdk
  sdk --> ctrl
  ctrl -->|"reads score"| badge
  ctrl --> pool
  pool -->|"lastprice"| oracle
  ctrl -->|"lastprice"| oracle
  score -.->|"4 reads completed repayments"| ctrl
```

New in this sprint: the score service, the drip, the SDK and the example. The contracts do not
change: the badge already lets a new signed `mint` replace a holder's badge, so a higher score
after a repaid loan needs no redeployment.

## D1 · Testnet that an outsider can use

1. **CETES has a price again.** `lastprice` for CETES through the pool's oracle returns a fresh
   price after our queued fallback route is applied; the hash is published. While the public
   testnet FX feed has no Mexican peso, that route serves a peso rate anchored by hand, and the
   "Try it" page shows its value and date.
2. **XLM is diagnosed.** Either `lastprice` for XLM returns a price, or a short published
   diagnosis explains why not and XLM stays out of the walkthrough. No redeployment.
3. **The test vault share stays out of the walkthrough.**
4. **A new account qualifies.** The badge's minimum account age is lowered on testnet by one
   admin call; the hash is published.
5. **The server decides the score.** Test badges are issued from a score and account age that
   our server computes; values sent by the client are ignored. An automated test proves it.
6. **A new account starts at the entry tier** (60 % LTV), so the walkthrough works from zero.
7. **Test collateral on request.** A small drip of test CETES, from the stock we hold from the
   issuer's sandbox, reaches any funded testnet account, with a per-account cap.
8. **Defaults can be recorded.** The current controller (`CCQDYAIN…NYJ6`) is authorized on the
   badge, so an insolvent liquidation marks the default; the hash is published.
9. **Nothing expires mid-test.** Contract TTLs are extended past 13 April 2027. A price monitor
   runs every 15 minutes in this repository's public CI and opens a public issue when a
   collateral price is more than an hour old.
10. **A public "Try it on testnet" page** lists the steps and shows live status: prices, the
    pause flag and free pool liquidity.
11. **On review day,** a brand-new account completes deposit → borrow → repay; all hashes are
    published.

## D2 · Integration kit, with the reputation loop

1. **SDK.** A minimal TypeScript SDK in this repository for the deployed contracts: read a
   borrower's limit and position; deposit, borrow, repay, withdraw.
2. **One command.** The example goes: new keypair → funded → test badge → test CETES → deposit →
   borrow → repay in full → limit read again. It prints every hash, and the badge score and the
   limit read on-chain before and after.
3. **The loop.** The score service counts completed repayments on our controller and re-issues
   the badge.
4. **Demo rule, stated in the guide.** On testnet, one completed loan moves an account up one
   tier, so the effect shows in a single run. It is a demo setting, not a production rule: a
   production rule needs size and time floors against wash loans.
5. **CI.** A job runs the example against testnet; its log is public.
6. **Guide.** One page, including the error codes a platform will meet.

## D3 · Outsider test, fixes and report

1. **Who.** One developer outside the team, from their own testnet account. We will ask the
   Stellar Chile chapter to choose them, so we do not pick our own tester. If the chapter has not
   named anyone by day 10 of the sprint, we name an independent developer outside the team in the
   changelog before week 3 starts.
2. **Pass mark.** A repaid loan and a higher limit, using only the guide and the public issue
   tracker.
3. **Every problem they hit** becomes a public issue, and is fixed or documented before the
   sprint ends.
4. **Report.** A two-minute video of the flow and a final report — what worked, what failed,
   what is left — in this repository.

## Plan by week

Each step has its work, a condition anyone can check, and the proof that goes in the changelog.

| when | work | done when | proof |
|---|---|---|---|
| before the sprint · now, from 14 Dec, unfunded | apply the price route for CETES and diagnose XLM; authorize the current controller on the badge; lower the badge's minimum account age on testnet; extend TTLs; server-side score and account age for test badges | `lastprice` for CETES through the pool's oracle returns a fresh price; a new account gets an entry-tier badge; a score sent by the client is ignored; the controller can record a default | changelog #1: every hash, the two read commands below and the commit |
| week 1 · to be dated | test-CETES drip; SDK reads, deposit and borrow | an account created that day gets an entry-tier badge and test CETES, and borrows through the SDK | changelog #2: that account's hashes and the commit |
| week 2 · to be dated | SDK repay and withdraw; the score service counts completed repayments; one-command example; CI run on testnet | one command goes from a new keypair to a repaid loan and a higher limit | changelog #3: the public CI log, with the badge score and the limit before and after |
| week 3 · to be dated | integration guide; "Try it on testnet" page; price monitor in public CI; the outside developer is named and starts | the page and the guide are public, and the monitor has opened an issue in a drill | changelog #4: the page URL, the guide and the drill issue |
| week 4 · to be dated | the outside developer runs the guide; fixes; video; final report | their repaid loan and higher limit, using only the guide and the issue tracker | changelog #5: their account, hashes and notes, the video and the report |

If a week slips, that week's changelog says so.

## Out of scope

Mainnet and real funds. An external audit, and the oracle redesign and admin multisig that our
published findings require before any mainnet step
([`audit/12_FINDINGS_CLOSED.md`](../audit/12_FINDINGS_CLOSED.md)). New contract generations, new
collateral types and the peso-denominated market. A wallet-based borrowing interface. Funding of
liquidity, user incentives, paid marketing or payments to testers. Nothing here promises yield or
returns.

## After this sprint

A named platform runs the kit in its own code; then a pilot on testnet with that platform.
Mainnet comes only after an external audit.

## Check the current state yourself

No keys needed. Substitute any funded testnet account for `<YOUR_ACCOUNT>`.

```bash
ORACLE=CCG6EAGO3VJIEP6DCY3WTNCNO4KCBQM2D6TXSAFOFRV67ZSBBXX2FQH4
CETES=CC72F57YTPX76HAA64JQOEGHQAPSADQWSY5DWVBR66JINPFDLNCQYHIC
BADGE=CDLLO7QEPX2FGOF4VVEV7ISD7PL6FGEBO4N7XMGSIPVULOW43DZRHWVD

# CETES price through the pool's oracle (fails today; returns a price after D1)
stellar contract invoke --id $ORACLE --network testnet --source-account <YOUR_ACCOUNT> \
  --send=no -- lastprice --asset "{\"Stellar\":\"$CETES\"}"

# Minimum account age the badge requires, in days
stellar contract invoke --id $BADGE --network testnet --source-account <YOUR_ACCOUNT> \
  --send=no -- get_min_wallet_age
```

Addresses of every live contract: the table at the top of the [README](../README.md).

## Changelog

One entry per week: the date, what was done, the transaction hashes and the commands to check
them, and what was left undone.

_No entries yet. The part before the sprint is in progress._
