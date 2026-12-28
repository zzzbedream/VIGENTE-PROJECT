# Open testnet — sprint plan and acceptance criteria

**Status, 28 December 2026:** the 15 December start depended on funding that was not approved.
The part of the plan that needs no funding is done, and its proof is in the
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

## Where it stands — measured 28 December 2026, 20:50 UTC

| | today | how it was read |
|---|---|---|
| collateral prices | USDC, CETES and XLM return a fresh price. The public testnet FX feed publishes the Mexican peso again, so no rate is anchored by hand. The test vault share still returns `#23` | read-only simulations of `lastprice` on the pool's oracle `CCG6EAGO…FQH4` |
| new loans | can be opened again; one ran on 28 December | changelog #1 |
| onboarding | a new account gets a badge at the entry tier (60 % LTV). It has no way to get test CETES on its own yet | `get_min_wallet_age` on the badge; the mint in changelog #1 |
| scoring | the server computes the score and the account age; what the client sends is ignored | commit `5620466`; the mint in changelog #1 |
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

*Items 1, 2, 4, 5, 6 and 8 are done: see [changelog #1](#changelog). In item 9 the TTLs are extended and
the monitor is not built. The criteria below stay as they were written.*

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
| before the sprint · 14 to 28 Dec, unfunded · **done** | apply the price route for CETES and diagnose XLM; authorize the current controller on the badge; lower the badge's minimum account age on testnet; extend TTLs; server-side score and account age for test badges | `lastprice` for CETES through the pool's oracle returns a fresh price; a new account gets an entry-tier badge; a score sent by the client is ignored; the controller can record a default | changelog #1: every hash, the two read commands below and the commit |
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

# CETES price through the pool's oracle, with 14 decimals (works since 28 December 2026)
stellar contract invoke --id $ORACLE --network testnet --source-account <YOUR_ACCOUNT> \
  --send=no -- lastprice --asset "{\"Stellar\":\"$CETES\"}"

# Minimum account age the badge requires, in days (0 on testnet since 14 December 2026)
stellar contract invoke --id $BADGE --network testnet --source-account <YOUR_ACCOUNT> \
  --send=no -- get_min_wallet_age
```

Addresses of every live contract: the table at the top of the [README](../README.md).

## Changelog

One entry per week: the date, what was done, the transaction hashes and the commands to check
them, and what was left undone.

### #1 · 28 December 2026 — the part before the sprint

Done on 14 and 28 December, without funding.

| what | proof |
|---|---|
| **CETES has a fresh price** through the pool's oracle. The public testnet feed publishes the peso again, so the route reads that feed instead of the hand-anchored rate we had planned | routes [`42be219b`](https://stellar.expert/explorer/testnet/tx/42be219b5903e09453e77dbc9a87db05f0d36ff96e846f23a18925d73ed28a8d) (peso) and [`9f62a37f`](https://stellar.expert/explorer/testnet/tx/9f62a37f11ed276f0a0e85c587fb99e57c0f7931d5c6c66b44664889b84f6a14) (CETES); first prices served [`c184b033`](https://stellar.expert/explorer/testnet/tx/c184b033b966ca91197d27cd3fbad1197c46dc51936dd2f5795c5d502e0b6985) and [`5da18a86`](https://stellar.expert/explorer/testnet/tx/5da18a8677ac79de11851e2561bdaedc4c29f4754b07a076d512b8c3201f19c1) |
| **XLM is diagnosed and has a price.** It had moved more than 20 % since the last price our aggregator served, so the deviation guard refused every new one; the binary in the pool's oracle slot reports that as an untyped error. We switched the guard off to let one fresh price through | route [`aa235df9`](https://stellar.expert/explorer/testnet/tx/aa235df96a8e006faf5a0b3deb7ed4ff28b73187739bd176c9a2a13bbb1f04b5), price [`847b0f98`](https://stellar.expert/explorer/testnet/tx/847b0f980af8700eab0d5dd5db2b617095f4580ecf815c129380216de0d6d35e); [`7decae6e`](https://stellar.expert/explorer/testnet/tx/7decae6ebdf76d75f46740497f3c1eac7cb25fb444aa4da2e9ce0fe868e7dfbc) queues the guard back at 20 %, applicable from 30 December, 20:46 UTC |
| **The current controller can record a default** on the badge | [`775a9ce0`](https://stellar.expert/explorer/testnet/tx/775a9ce03ecfb621a998bc85fd6077e8da45ceb76c0b82a55c0ef567490a01bd) |
| **A new account qualifies:** the badge's minimum account age is 0 on testnet | [`cbb441fe`](https://stellar.expert/explorer/testnet/tx/cbb441fec633a3a5222f1214ff31e2655ef01d481ec029c7042c41cbbad75a00) |
| **The server decides the score.** We sent a forged score of 1,000 and an account age of 9,999 days for an account created that day; the badge was minted with 300, the entry tier | commit [`5620466`](https://github.com/zzzbedream/VIGENTE-PROJECT/commit/5620466), mint [`f8c4e87c`](https://stellar.expert/explorer/testnet/tx/f8c4e87c1b72caf68b0e0290d4d8b62ce0a791e76864b1e53ab05f8879756d9c) |
| **Contract TTLs extended** to about 18 April 2027, for the badge, the controller and both aggregators | [`55270591`](https://stellar.expert/explorer/testnet/tx/55270591ed74eae73742014c5ec013a932c280ad011f26365d7f8f9e3d82fa90) · [`805de719`](https://stellar.expert/explorer/testnet/tx/805de71925be94628d008ccb4399630374d6f94d58497791d00ceb536bfe1750) · [`aa1b5593`](https://stellar.expert/explorer/testnet/tx/aa1b5593c2fed6bcb52d41d20e9e3585b2d923d6a16468f71bd19c546f7da563) · [`a8ba53b8`](https://stellar.expert/explorer/testnet/tx/a8ba53b8393849166b82475492e124a74898eeeb3d06e33975c5407890fa36e2) · [`62bbd9eb`](https://stellar.expert/explorer/testnet/tx/62bbd9eb4e12f3b930ec2b4927dbaf1976548463d19032c03f7ce6a892a0ba76) · [`8d3485c7`](https://stellar.expert/explorer/testnet/tx/8d3485c74ad8e9011b9dc9d68fab6b9a40614fae7c9b34975e3b788cead0eae6) · [`cc05ab72`](https://stellar.expert/explorer/testnet/tx/cc05ab7240f5ed874de53701b62ae88a2666b834bf5b035b757992c9a37c4ee7) · [`63e36032`](https://stellar.expert/explorer/testnet/tx/63e36032a550d28551c1818e853529d2c33c64a5bca8680b0df7d24b394d1bd2) |

**What this weakens, on testnet.** The guard on the peso and CETES routes is 10 % instead of 5 %. The guard
on XLM is off until 30 December. With a minimum age of 0, the badge's age check no longer stops
throwaway accounts.

**Check it yourself:** the two commands above. On 28 December, 20:53 UTC, they returned
`{"price":"6024624281239","timestamp":1798491231}`, which is 0.0602 USD per CETES, and `0`.

**Also run on 28 December, outside this sprint's scope.** Every account is ours.

- **First loan in a peso token:** 80 CETES deposited [`23b1340b`](https://stellar.expert/explorer/testnet/tx/23b1340b1323249c4eeaa7ad97197199666ba1e2f190a0f0bde0a3a300c5028d), 50 MEXe borrowed [`f004cd52`](https://stellar.expert/explorer/testnet/tx/f004cd528be63b5ab1b7094250ba10b9e89c4fe60141ba36607535cd00630dee), on the peso
  controller `CARG2RUN…XT7G`. The reserve was activated in [`585ca24d`](https://stellar.expert/explorer/testnet/tx/585ca24d5d97ffc47756c9efdde3d08f36083a418f7879383901ac0b7f95b69a) and supplied by us with 2,000 MEXe
  in [`54911625`](https://stellar.expert/explorer/testnet/tx/54911625be98b74f18aa766f65a67fec5a9e7f80139d1eeb57e78f632d760a2c).
- **The October loan against CETES, closed:** 2,000 CETES deposited [`296c8281`](https://stellar.expert/explorer/testnet/tx/296c82812ac0b92de2be8175917f65230240339b1c20f831f509a6ca80d5e95f) and 70 USDC borrowed
  [`4224d9c7`](https://stellar.expert/explorer/testnet/tx/4224d9c7996f72bd969ecfb790895d67ed8d7b423050ac69a85bf2a56eb324d9) on 28 October; repaid [`2be89695`](https://stellar.expert/explorer/testnet/tx/2be896952c15a84ddbc62b3a30792ecba49aed2ab0e7e0ac51b8e98b97b80737) and the CETES withdrawn [`e14d6b54`](https://stellar.expert/explorer/testnet/tx/e14d6b5472cdaef65b0e64adaa7fdb76cbd071869b26e24e5b13a611ab291caf) on 28 December. The
  borrower returned the principal only: the controller does not charge interest yet.
- **A finding.** Closing that loan showed that the cap in `sweep_interest` uses the wrong scale. It is
  recorded as open in [`audit/12_FINDINGS_CLOSED.md`](../audit/12_FINDINGS_CLOSED.md).

**Left undone:** everything in weeks 1 to 4, which will be dated here before they start.
