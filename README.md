# Reputation-Priced Credit for Tokenized Assets on Soroban

![Network](https://img.shields.io/badge/stellar-testnet-blue) ![Pool](https://img.shields.io/badge/own%20pool-active-22c55e) ![Oracle](https://img.shields.io/badge/oracle-3--of--5%20threshold-22c55e) ![License](https://img.shields.io/badge/license-MIT-purple)

**Borrow against a tokenized asset instead of selling it — with a credit limit set by your
on-chain history, not by one ratio per asset that ignores who is borrowing.**

**Who it is for.** Platforms and payment operators that hold tokenized assets, or serve users who
do: they integrate the credit engine instead of building one. **Testnet only** — no external
audit, no mainnet, no outside users yet. What is and is not built is listed
[below](#what-does-not-exist-yet).

## The problem

Someone holding a tokenized treasury bill who needs cash today has one option: **sell**. They
lose the yield and they lose the position, permanently, to solve a temporary liquidity need.

Lending markets could solve this, but on-chain lending has no memory: every borrower posts the
same over-collateralization, whatever their history. **The information that would make credit
cheaper exists on the ledger and nothing reads it.**

**On Stellar the gap is measurable.** Tokenized real-world assets on the network passed
US$ 5 billion in early November 2026 ([SDF, Q3 2026 report](https://stellar.org/blog/foundation-news/q3-2026-the-rail-put-to-work)).
In October, RedStone found about 0.1 % of the US$ 3.56 billion it tracked working as collateral.
The one live lender it found, Templar (which takes Stellar assets over a bridge to NEAR), had
US$ 100,000 of USDC supplied in each of its CETES and USTRY markets, with US$ 34 and US$ 223
borrowed, while its larger market against an AAA-CLO fund was 98.8 % borrowed, which RedStone
reads as a looped carry trade
([RedStone research, data as of 16 October 2026](https://redstone.finance/research/next-phase-rwa-stellar-2026/)).
Capacity to lend against these bonds exists and almost nobody uses it: an anonymous holder has
little reason to borrow against a bond it can redeem with the issuer at little cost. Credit
against them makes sense inside a platform that knows the borrower and sets a limit for it — the
case Vigente is built for, and still to be proven.

Read-only reads of three lending pools on mainnet, 30 November 2026: the YieldBlox pool on Blend
([`CCCCIQSD…YFS`](https://stellar.expert/explorer/public/contract/CCCCIQSDILITHMM7PBSLVDT5MISSY7R26MNZXCX4H7J5JQ5FPIYOGYFS))
held about 31,000 CETES at a 0 % collateral factor, with borrowing disabled (status 3, on ice);
a pool on BLNT, a fork of Blend, that lists CETES at 60 %
([`CAUTPSQD…VF4D`](https://stellar.expert/explorer/public/contract/CAUTPSQDAJEUV5XEU3EXFVYRGDJLEJGVTFJCFZCSPTDCREAMZ573VF4D))
is active and held none; a Blend pool that lists it at 80 %
([`CADR6Q2U…TQVY`](https://stellar.expert/explorer/public/contract/CADR6Q2UOCDJAGXMAB2E6SRT35STLZ2IGLZUCXJQG7TC2LNKCU5RTQVY))
is still in setup and held none.

## What is live right now

**One canonical table.** Every other document in this repo points here instead of
repeating addresses. If a document disagrees with this table, this table is right.

| Contract | ID | What it does | Status |
|---|---|---|---|
| **`margin-controller`** | [`CCQDYAIN…NYJ6`](https://stellar.expert/explorer/testnet/contract/CCQDYAINLCBYBVMU4TAESACSMX4KTMSK3UFTHYIOLBIFBFPF2LCYNYJ6) | Sets each user's LTV from their reputation, then forwards to the pool. USDC debt | **current** (v4) |
| `margin-controller`, peso debt | [`CARG2RUN…XT7G`](https://stellar.expert/explorer/testnet/contract/CARG2RUNATN53FU6AGIWD2UE4ZPOUOLNUDIUECO3DSZMUNBYUEOAXT7G) | Same binary as v4, configured with a peso token (MEXe, issuer sandbox) as the debt asset | **first loan 28 December 2026** |
| `margin-controller`, previous | [`CAH2BHAE…C75W`](https://stellar.expert/explorer/testnet/contract/CAH2BHAEBYUCVQ4UQGNZKCLDD2KLP7GY3F2PWMNMXOZ7S54WLHG3C75W) | v3. Still live, with test positions open; the ratio measurements in `audit/12` were taken here | **superseded 2026-10-28, still live** |
| **`oracle-aggregator`** | [`CCG6EAGO…FQH4`](https://stellar.expert/explorer/testnet/contract/CCG6EAGO3VJIEP6DCY3WTNCNO4KCBQM2D6TXSAFOFRV67ZSBBXX2FQH4) | Our SEP-40 feed: per-asset routes, 48h timelock, staleness and deviation guards | **active** |
| **Vigente pool** | [`CDYUHA3T…HNUI`](https://stellar.expert/explorer/testnet/contract/CDYUHA3TPDCAP5FAJMVPMFDW35ZCPSUV2ND2K2G5EB3QYMUDERKPHNUI) | Isolated Blend pool wired to our aggregator. Five reserves: USDC, XLM, CETES and MEXe (both from the issuer's sandbox) and a test vault share we issued ourselves | **`status: 0`** |
| **`vigente-badge` v3** | [`CDLLO7QE…HWVD`](https://stellar.expert/explorer/testnet/contract/CDLLO7QEPX2FGOF4VVEV7ISD7PL6FGEBO4N7XMGSIPVULOW43DZRHWVD) | Soulbound reputation. `mint` needs 3-of-5 ed25519 signatures verified on-chain | **active** |
| Reflector | `CCYOZJCO…RN63` | Upstream price source — **third party**, not ours | — |

### The controller's succession

Soroban contracts here have **no upgrade function** — there is no
`update_current_contract_wasm` anywhere in this repo. That is a deliberate choice, and it
has a price: every fix is a new deployment and a voluntary user migration. Five
generations is not churn, it is what that choice costs.

| Gen | Address | Status | Why it was replaced |
|---|---|---|---|
| v0 | [`CAZ2JITV…S3FC`](https://stellar.expert/explorer/testnet/contract/CAZ2JITV36BJ5FO3UYM5XS32CISZ3JUCLW4GWYLGDUXHOGNJHELTS3FC) | historical | Findings from the 11-jul security review. Demo position exited cleanly before retirement |
| v1 | [`CA4SFW73…CHDV`](https://stellar.expert/explorer/testnet/contract/CA4SFW7354P7AR6JQWLPNP4LUAH74KILBWMM2KFOJUJAOUM74XCMCHDV) | historical, still live | Ran on Blend's **canonical** pool. Replaced when we moved to our own pool so our aggregator could sit in the oracle slot. Kept live so earlier published evidence stays verifiable |
| v2 | [`CCZNOV65…OCLJ`](https://stellar.expert/explorer/testnet/contract/CCZNOV65BYYMJP35CJDBRSUE5S6HRAW4R2MCB7LY4SVOXOHJKWK7OCLJ) | **superseded 2026-09-02**, still live | Closing **M-02** (`try_slash`), **M-03** (proportional liquidation) and **M-04** (per-user cap) required a new instance, because the contract cannot be upgraded. Built before the toolchain pin, so its build is **not reproducible**. Still holds **10 XLM that cannot be recovered** — finding N-01 |
| v3 | [`CAH2BHAE…C75W`](https://stellar.expert/explorer/testnet/contract/CAH2BHAEBYUCVQ4UQGNZKCLDD2KLP7GY3F2PWMNMXOZ7S54WLHG3C75W) | **superseded 2026-10-28**, still live | Closing **N-01** (untracked pool interest) and **N-02** (uncollectable protocol cut) required a new instance. Kept live: test positions are still open on it, and the ratio measurements in `audit/12` were taken here |
| **v4** | [`CCQDYAIN…NYJ6`](https://stellar.expert/explorer/testnet/contract/CCQDYAINLCBYBVMU4TAESACSMX4KTMSK3UFTHYIOLBIFBFPF2LCYNYJ6) | **current** | Mandatory per-user cap at listing, typed errors, `sweep_interest` and `sweep_seized`. First generation to hold a tokenized government bond as collateral. Ledger hash `d6b5add0…`, verified equal to the reproducible build of its commit **on the machine that built it**, not across machines — see `contracts/deployed-wasm-hashes.json` and finding M-05. A second instance of the same binary, [`CARG2RUN…XT7G`](https://stellar.expert/explorer/testnet/contract/CARG2RUNATN53FU6AGIWD2UE4ZPOUOLNUDIUECO3DSZMUNBYUEOAXT7G), is configured for peso debt |

The pool **did not change** across v2 → v4. The pool's immutable slot holds the *oracle*, not
the controller, so only the controller address moved. The aggregator in that slot did not change
either; since October it delegates the pricing of the tokenized bond to a second aggregator of
ours, because the binary in the slot predates accrual pricing and cannot be replaced.

**The source tree is ahead of v4.** Reporting an issuer freeze and covering recorded bad debt
are written and tested, and not deployed.

> **Reading older documents.** `audit/` and `docs/SCF_REBUTTAL.md` cite `CCZNOV65…` on
> purpose: that is where those measurements were actually taken, and rewriting them would
> falsify the record. An address in an audit document is evidence of where something was
> measured, not a claim about what is active today. For what is active today, this table
> is the only source. The same applies inside this README: the commands below read from v3
> (`CAH2BHAE…`), and the transactions in the evidence table predate v4. The two demo accounts
> have since withdrawn their collateral, so `max_borrow` returns 0 for both as of 25 November
> 2026 — the ratio below is a record of what was measured, and the note under the commands
> says how to reproduce it.

## The evidence

Transaction hashes, not adjectives. Every one opens in a browser and says the same thing in a
year that it says today.

| What it proves | Transaction |
|---|---|
| Pool activated — `status: 2 → 0` | [`00130c83`](https://stellar.expert/explorer/testnet/tx/00130c8361571de6c0d7fdd57633bd4e3698c0a1b7103d5f6425518d813c3bab) |
| Silver deposits 1,000 XLM | [`787a44ad`](https://stellar.expert/explorer/testnet/tx/787a44ad68998cdeca21d0fda19970a70b08c3b594cf0af73b7a246e6b33d0e4) |
| Gold deposits **the same** 1,000 XLM | [`98c0ea45`](https://stellar.expert/explorer/testnet/tx/98c0ea45007a18838640e78064505129477a469b9e2e721340116897aa0c842f) |
| Borrow through the controller | [`e85cb1a6`](https://stellar.expert/explorer/testnet/tx/e85cb1a6f9786ff95068c80acb9ca56da3a70670f371c0167b09526f68d78692) |
| Repay → debt reaches zero | [`a1436a2d`](https://stellar.expert/explorer/testnet/tx/a1436a2dc0a48948aee5a36179366af27e835d475fcf44f90a2f389ecc7c5305) |
| Withdraw collateral | [`c07ed1a2`](https://stellar.expert/explorer/testnet/tx/c07ed1a2bad54897ba3cd5d057eb0fa2e6c07f49b4b2aa727255e7a9b8668e2f) |
| **A loan against a tokenized bond:** 2,000 CETES deposited, 70 USDC borrowed (28 October 2026) | [`296c8281`](https://stellar.expert/explorer/testnet/tx/296c82812ac0b92de2be8175917f65230240339b1c20f831f509a6ca80d5e95f) · [`4224d9c7`](https://stellar.expert/explorer/testnet/tx/4224d9c7996f72bd969ecfb790895d67ed8d7b423050ac69a85bf2a56eb324d9) |
| The same loan repaid and the 2,000 CETES withdrawn (28 December 2026) | [`2be89695`](https://stellar.expert/explorer/testnet/tx/2be896952c15a84ddbc62b3a30792ecba49aed2ab0e7e0ac51b8e98b97b80737) · [`e14d6b54`](https://stellar.expert/explorer/testnet/tx/e14d6b5472cdaef65b0e64adaa7fdb76cbd071869b26e24e5b13a611ab291caf) |
| First loan in a peso token: 50 MEXe against 80 CETES | [`f004cd52`](https://stellar.expert/explorer/testnet/tx/f004cd528be63b5ab1b7094250ba10b9e89c4fe60141ba36607535cd00630dee) |
| **Admin pauses the contract** | [`e8803f60`](https://stellar.expert/explorer/testnet/tx/e8803f60719d78e29dfcc4b593b8e687e4c93d2c49092701d132ef3dc9d12a82) |
| **User withdraws everything anyway, while paused** | [`d370b84a`](https://stellar.expert/explorer/testnet/tx/d370b84aab83cce899a3d944e7f9916520a202bdc4a4258e4a465d6006b6ba32) |

### Reputation actually changes the credit

Two accounts. **Identical collateral**, deposited in the two transactions above. Same block,
same contract. The only difference is the score.

| Account | Score | LTV | `max_borrow` (sample read) |
|---|---|---|---|
| `GC6IPCM3…` | 650 — Silver | 7500 bps | 1219070589 |
| `GDESGH52…` | 850 — Gold | 8500 bps | 1381613334 |

`1381613334 / 1219070589 = 1.13333…` — **exactly `8500 / 7500`.**

The ratio is the invariant. The absolute figures drift between reads because the oracle price
is live, so yours will differ; the ratio will not. **Recompute it yourself** with the commands
below.

### Non-custodial is a property of the code, not a promise

The admin's strongest lever is `pause()`, and it **cannot trap funds**: `withdraw_collateral`,
`repay` and `liquidate` never read the pause flag. The last two transactions in the table show it
under adversarial conditions: the admin pauses and, twenty seconds later, the user still withdraws
the 800 XLM they had left.

Full inventory of what the admin can and cannot do:
[`contracts/margin-controller/README.md`](contracts/margin-controller/README.md).

## Verify it yourself

No keys needed for any of this. Substitute any funded testnet account for `<YOUR_ACCOUNT>`.

```bash
POOL=CDYUHA3TPDCAP5FAJMVPMFDW35ZCPSUV2ND2K2G5EB3QYMUDERKPHNUI
# v3: where the comparison was measured. The current code is v4 (see the table); the same
# commands work on either.
CTRL=CAH2BHAEBYUCVQ4UQGNZKCLDD2KLP7GY3F2PWMNMXOZ7S54WLHG3C75W

# 1. The pool is active AND runs on our oracle → status 0, oracle CCG6EAGO…
stellar contract invoke --id $POOL --network testnet \
  --source-account <YOUR_ACCOUNT> --send=no -- get_config

# 2. The tier ladder lives on-chain, not in a config file
stellar contract invoke --id $CTRL --network testnet \
  --source-account <YOUR_ACCOUNT> --send=no -- get_tier_ltv

# 3. Borrowing capacity for each demo account — recompute the ratio
stellar contract invoke --id $CTRL --network testnet --source-account <YOUR_ACCOUNT> \
  --send=no -- max_borrow --user GC6IPCM3OO44PW4Y62XD54HLT5Q23E5OFNFMYPMNUDSDRUK37ZFB6ECZ
stellar contract invoke --id $CTRL --network testnet --source-account <YOUR_ACCOUNT> \
  --send=no -- max_borrow --user GDESGH52DW7PYVRTYR43POJ7QHHLZ337SLKSAVMQ4OKFKNS2RPT3YJYF
```

**The transactions above are immutable; these commands read current state.** If an account has
withdrawn its collateral since, `max_borrow` returns 0 — that is the system working, not the
record being wrong. Deposit first if you want to reproduce the comparison live.

## Architecture

```
user ──deposit / borrow / repay / withdraw──▶ margin-controller
                                                     │
                          reads score ───────────────┤
                                 │                   │
                          vigente-badge      prices both legs
                          (3-of-5 SBT)              │
                                                     ▼
                                            oracle-aggregator (ours, SEP-40)
                                                     │
                                                     ├──▶ Reflector (third party)
                                                     │
                                            Blend pool ◀── lastprice()
```

**Blend never sees the score.** Its interface takes `Request{address, amount, request_type}` —
there is no reputation field, and we never ask it to add one. All the credit policy lives in
our wrapper, which is precisely why this composes with an immutable lending market that was
never designed for it.

A Blend pool's oracle slot is **immutable after deployment**, so this pool is permanently bound
to a feed we operate. Full design, including the off-chain half and the trust boundary:
[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## What does not exist yet

This section is what makes the rest of the document credible.

*(Updated 28 December 2026. Before 25 November this list still said liquidation seized
the whole position, that there was no per-user cap and that collateral was XLM only. All three
had been built by then; the list was behind the code.)*

- **Origination fee module** — `borrow` disburses the full amount, no deduction.
- **Interest for the borrower.** The controller tracks principal only, so a borrower returns what
  they borrowed and nothing else. The pool does accrue interest on our aggregate position, and
  today the project pays it. Passing it on to the borrower is still to be built.
- **A liquidation on the current controller.** Liquidation is proportional — at most half the
  debt per call, and the rest of the collateral stays with the borrower, unless the position is
  insolvent: then all of its collateral is seized and the remaining debt is recorded as bad
  debt — and a partial liquidation ran on testnet on the previous instance
  ([`2f4eae27`](https://stellar.expert/explorer/testnet/tx/2f4eae27e7ba653c9bb12e82c6d9f079d2e667304c6f6904c80b36a2d5f3f7c4):
  health went from 99 to 120). None has run on the current one.
- **Third-party tokenized assets beyond one issuer's sandbox.** CETES, used as
  collateral, and MEXe, used as debt, come from the Etherfuse sandbox. The other tokenized asset in
  the pool is a test vault share we issued ourselves.
- **Price guards at their normal setting.** USDC, XLM, CETES and MEXe price through the pool's
  oracle again since 28 December 2026. To get there, the deviation guard on XLM is off until 30
  December, and the ones on CETES and the peso went from 5 % to 10 %. The test vault share is past
  its validity window and has no price.
- **A production fiat-ramp client.** A sandbox client runs on-ramp orders and a swap; idempotent
  retries and webhook verification are not built.
- **Issuer-freeze handling and bad-debt cover on-chain.** Written and tested; not deployed.
- **Anything signed with an issuer.** What exists with Etherfuse is an organisation approved in
  their sandbox, created by accepting their online terms. Nothing has been signed for production.
- **A borrowing interface.** The web app scores an account and mints a reputation badge.
  Depositing, borrowing and repaying are contract calls and CLI only.
- **Repayments feeding the score.** Today the score is computed off-chain from the account's
  on-chain history; repaying a loan does not raise a borrower's limit yet.
- **An independent audit.** The security review to date was internal — the author's own,
  AI-assisted — with findings remediated on-chain. The full register, including open items
  found on 2026-09-02, is in [`audit/10_SECURITY_REVIEW_REPORT.md`](audit/10_SECURITY_REVIEW_REPORT.md);
  the post-mortem of the 2026 Blend incidents and of our own findings is in
  [`audit/11_POSTMORTEM.md`](audit/11_POSTMORTEM.md) · [`audit/12_FINDINGS_CLOSED.md`](audit/12_FINDINGS_CLOSED.md).
  Open as of 28 December 2026: **H-03** (deviation guard), **M-07** (single-key admin), a check
  of the tier ladder against the pool's reserve factors, opened on 9 November, and the cap in
  `sweep_interest`, which uses the wrong scale, opened on 28 December; **M-01** and **M-05** are
  half closed. The current state of each is at the top of `audit/12`.
- **Mainnet** — testnet by design, until that independent audit exists.
- **External users** — every account here is ours or a labelled synthetic. No TVL.

**And the honest limit of the design:** the reputation layer is **not trustless**. Scores are
computed off-chain and signed 3-of-5; the chain verifies signatures, not methodology. The five
signers are cryptographically independent but co-located, which removes single-key compromise,
not single-operator compromise. Both are deliberate trade-offs, and reducing them is funded
work, not a claim.

## Run the tests

From a fresh clone. These are standalone crates — **there is no cargo workspace**, so
`--workspace` will not work.

```bash
for c in vigente-badge margin-controller oracle-aggregator; do
  printf "%-20s " "$c"; (cd contracts/$c && cargo test -j 1 2>&1 | grep "^test result" | head -1)
done
```

Use `-j 1` on memory-constrained machines; default parallelism can exhaust the compiler.

Last full run, 25 November 2026: **192 tests** across the three contracts — controller 99,
aggregator 43, badge 45 + 5 smoke.

```bash
cd web && npm install && cp .env.local.example .env.local && npm run dev
npm run validate-t1     # JSON status report for reviewers
```

## Status and roadmap

**Stellar testnet.** The credit cycle has run end to end on our own pool with our own oracle;
evidence above and in [`audit/08_POOL_ACTIVATION.md`](audit/08_POOL_ACTIVATION.md). Collateral
pricing on testnet is back since 28 December 2026, and new loans can be opened.

Built since this section was first written, without funding: proportional liquidation,
per-user caps, custody property tests, the first tokenized asset listed and priced, and a
sandbox ramp client. Still ahead, in order: **an open testnet** (in progress) — an outside
developer gets a test badge and test collateral, borrows and repays using only a public guide
and a TypeScript integration kit, and a loan repaid in full raises the borrower's score ·
**a first pilot platform** — a named platform or payment operator running the engine on
testnet for its own users or treasury · **the rest of the integration** (fee module,
production ramp client, monitoring plan) · **capped mainnet**,
only after an independent audit (multisig and timelock, a redesigned price guard, and a pilot
that publishes repayment rate **by reputation band** — the number that validates or refutes
the whole thesis).

## For integrators

The badge is readable by any Soroban contract. No permission, no registration, no token.

```rust
#[contractclient(name = "BadgeClient")]
pub trait VigenteBadge {
    fn is_defaulted(env: Env, borrower: Address) -> bool;
    fn get_score(env: Env, borrower: Address) -> Option<u32>;
}
```

Interface spec: [`contracts/vigente-badge/INTERFACE.md`](contracts/vigente-badge/INTERFACE.md) ·
live ABI: [`docs/integration/abi-v3.json`](docs/integration/abi-v3.json) · compilable example:
[`examples/integration-snippet/`](examples/integration-snippet/) · proposed ecosystem standard:
[`docs/integration/sep-draft-credit-attestation.md`](docs/integration/sep-draft-credit-attestation.md).

`margin-controller` is itself the reference consumer.

## Team, license, disclosure

Two people: a founder and a CTO. Roles and the honest authorship distribution in [`docs/TEAM.md`](docs/TEAM.md) —
verify with `git shortlog -sne --all`. Contact: zzzbedream@gmail.com ·
X: [@vigenteprotocol](https://x.com/vigenteprotocol) · Site: [vigenteprotocol.tech](https://vigenteprotocol.tech)

AI assistance disclosed per SCF Open Track requirements in
[`docs/AI_DISCLOSURE.md`](docs/AI_DISCLOSURE.md). Threat model:
[`docs/THREAT_MODEL.md`](docs/THREAT_MODEL.md).

MIT — see [LICENSE](./LICENSE).

---

<p align="center">
  <strong>Vigente Protocol</strong><br/>
  Reputation-priced credit for tokenized assets on Soroban<br/>
  <a href="audit/08_POOL_ACTIVATION.md">Evidence</a> ·
  <a href="https://stellar.expert/explorer/testnet/contract/CCQDYAINLCBYBVMU4TAESACSMX4KTMSK3UFTHYIOLBIFBFPF2LCYNYJ6">Margin controller</a> ·
  <a href="https://stellar.expert/explorer/testnet/contract/CDYUHA3TPDCAP5FAJMVPMFDW35ZCPSUV2ND2K2G5EB3QYMUDERKPHNUI">Pool</a>
</p>

[SEP-40]: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0040.md
