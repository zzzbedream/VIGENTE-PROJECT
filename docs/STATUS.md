# Status

Updated 28 December 2026. Everything runs on Stellar testnet, with test assets and our own test
accounts. No real money is involved.

## What works

| | Check it |
|---|---|
| The full cycle against tokenized bonds: deposit, borrow, repay, withdraw | [deposit](https://stellar.expert/explorer/testnet/tx/296c82812ac0b92de2be8175917f65230240339b1c20f831f509a6ca80d5e95f), [loan](https://stellar.expert/explorer/testnet/tx/4224d9c7996f72bd969ecfb790895d67ed8d7b423050ac69a85bf2a56eb324d9), [repayment](https://stellar.expert/explorer/testnet/tx/2be896952c15a84ddbc62b3a30792ecba49aed2ab0e7e0ac51b8e98b97b80737), [withdrawal](https://stellar.expert/explorer/testnet/tx/e14d6b5472cdaef65b0e64adaa7fdb76cbd071869b26e24e5b13a611ab291caf) |
| A limit for each borrower: 60 %, 75 % or 85 %, by score | [evidence in the README](../README.md#reputation-actually-changes-the-credit) |
| Exits that stay open while the contract is paused | [pause](https://stellar.expert/explorer/testnet/tx/e8803f60719d78e29dfcc4b593b8e687e4c93d2c49092701d132ef3dc9d12a82), [withdrawal](https://stellar.expert/explorer/testnet/tx/d370b84aab83cce899a3d944e7f9916520a202bdc4a4258e4a465d6006b6ba32) |
| Proportional liquidation, at most half the debt per call | [health from 99 to 120](https://stellar.expert/explorer/testnet/tx/2f4eae27e7ba653c9bb12e82c6d9f079d2e667304c6f6904c80b36a2d5f3f7c4), on the previous version |
| A loan in a peso token | [50 MEXe against 80 CETES](https://stellar.expert/explorer/testnet/tx/f004cd528be63b5ab1b7094250ba10b9e89c4fe60141ba36607535cd00630dee) |
| Prices for USDC, XLM, CETES and MEXe through our own feed | [read one](../README.md#verify-it-yourself) |
| A score calculated by our server, which ignores what the client sends | we sent a forged 1,000 and the badge was issued with [300](https://stellar.expert/explorer/testnet/tx/f8c4e87c1b72caf68b0e0290d4d8b62ce0a791e76864b1e53ab05f8879756d9c) |
| Caps per client and per asset | set when an asset is listed; covered by tests |
| 192 tests across the three contracts | [run them](../README.md#run-the-tests); all pass on 28 December 2026 |

## What is missing

**Before real money**

- **An external audit.** The review so far is internal, by the author of the code.
- **Mainnet.** There is no date. It waits for the audit, for admin keys held by more than one
  person, and for a new design of the price guard.
- **Independent signers for the score.** Our own service calculates the score from the account's
  public Stellar history. The chain checks 3 of 5 signatures, but we hold the five keys, and on the
  deployed badge the admin can replace them at once. The chain proves who signed, not that the score
  is right.

**In the product**

- **Interest for the borrower.** The contract tracks principal only, so a borrower returns what they
  borrowed and nothing else. The pool does charge interest on our total position, and today the
  project pays it.
- **Repayments that raise the score.** Repaying a loan does not change the limit yet.
- **A borrowing interface.** The web app calculates a score and issues a badge. Depositing, borrowing
  and repaying are contract calls.
- **An integration kit.** The contracts have a reference, but there is no TypeScript kit or
  step-by-step guide yet. It is
  [what we build next](OPEN_TESTNET_SPRINT.md).
- **A production ramp.** A sandbox client runs on-ramp orders and a swap. Safe retries and webhook
  verification are not built.
- **A fee for opening a loan.** `borrow` sends the full amount.

**In the evidence**

- **Outside users.** Every account so far is ours, and no platform has confirmed yet that it needs
  this.
- **A liquidation on the current version of the controller.** None has run on it yet.
- **Assets from more than one issuer.** CETES and MEXe come from the Etherfuse sandbox, where we have
  an approved organisation created by accepting their online terms. Nothing has been signed for
  production. The other tokenized asset in the pool is a test share we issued ourselves.
- **Issuer freezes and bad debt.** Reporting a freeze and covering recorded bad debt are written and
  tested, and not deployed.

## Open findings

From our internal review. The [register](../audit/12_FINDINGS_CLOSED.md) has the detail of each one.

| Finding | Severity | What it means | What closes it |
|---|---|---|---|
| **H-03**, price guard | High for mainnet, low on testnet | The guard slows down a price manipulation and does not stop it, and it can also block a real jump. It accepts a limit of zero, which switches it off | A new design, in the mainnet feed |
| **M-07**, single-key admin | Medium | One key administers the pool, the feed and the controllers; another one administers the badge and can replace its signers | Admin keys held by more than one person |
| Cap in `sweep_interest` | Medium | It uses the wrong scale, so a third party could pay users' pool debt with their own money while our books still show it, and block repayments. No funds can be taken out | A new version of the controller |
| Tiers against the pool's factors | Not rated | The limits are checked against one global maximum, not against what the pool accepts for each asset. A top-tier loan against bonds could leave our position at the pool's edge | A new version of the controller |
| **M-01**, storage expiry | Medium, half closed | Contract storage on Stellar expires unless someone extends it. A weekly job checks the contracts in use and opens an issue below 30 days; extending them is by hand. Today they expire between February and April 2027 | Extending them without depending on one person |
| **M-05**, reproducible builds | Medium, half closed | Binaries match a rebuild on the machine that built them, not on others | The same result on any machine |

## Settings that are weaker on testnet

- The badge accepts accounts of any age, so a new account can try the flow. The control against
  throwaway accounts is off.
- Low scores are raised to the entry tier (300 points, 60 %) when a badge is issued.
- The price guard allows moves of 10 % on CETES and on the peso. On XLM it has been off since 28
  December 2026; the change back to 20 % is queued on-chain and can be applied from 30 December.
- The test vault share has no price, so nobody can borrow against it.
- The Stellar Development Foundation can reset testnet, which would erase the contracts and the
  transactions linked here.
