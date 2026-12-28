<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/banner-dark.png">
  <img src="docs/assets/banner-light.png" width="100%" alt="Vigente Protocol. Dollar credit backed by digital bonds for your platform.">
</picture>

# Vigente Protocol

**A credit engine on Stellar, for platforms to build into their own product.** Their clients lock
tokenized government bonds as collateral, borrow digital dollars for a few days, and get the bonds
back when they repay. How much each client can borrow depends on that client's on-chain reputation,
not on one ratio for everyone.

It is made for fintechs, digital wallets, treasuries and payment operators in Latin America. It is
not a consumer app.

> **On testnet · No external audit · Not open to the public.** Everything here runs with test
> assets and test accounts. [What works and what is missing](docs/STATUS.md).

[Website](https://vigenteprotocol.tech/en) · [How it works](#how-it-works) · [Live contracts](#what-is-live-right-now) · [Verify it](#verify-it-yourself) · [Integrate](#integrate) · [Documentation](#documentation)

## Why

A business keeps its cash in tokenized government bonds and needs dollars for a payment a few days
away. Selling the bonds means changing currency twice: on the way out and on the way back. A short
loan against them avoids both, if the limit makes sense for that business.

On Stellar that is still rare. Of US$ 3.56 billion in tokenized real-world assets, about 0.1 % was
working as collateral in October 2026
([RedStone research](https://redstone.finance/research/next-phase-rwa-stellar-2026/)). The secured
lenders there set one ratio per asset or per market, the same for every borrower. Vigente sets it
per borrower, and is built to run inside a platform that already knows its clients.
[What we measured](docs/MARKET_ANALYSIS.md).

## How it works

```mermaid
flowchart LR
  client["A platform's client"] -->|"deposits, borrows,<br/>repays, withdraws"| ctrl["margin-controller<br/>sets the limit"]
  badge["vigente-badge<br/>score, 0 to 1,000"] -->|"who is asking"| ctrl
  oracle["oracle-aggregator<br/>price feed"] -->|"what the collateral is worth"| ctrl
  ctrl -->|"an ordinary request,<br/>with no score in it"| pool["Isolated Blend pool<br/>holds the dollars"]
  oracle -->|"prices"| pool
```

| Step | What happens | On testnet |
|---|---|---|
| **1. Deposit** | The client locks the bonds in the contract. | [2,000 CETES](https://stellar.expert/explorer/testnet/tx/296c82812ac0b92de2be8175917f65230240339b1c20f831f509a6ca80d5e95f) |
| **2. Limit** | The contract reads the client's score and sets the limit: 60 %, 75 % or 85 % of what the collateral is worth. Below 300 points there is no credit. | [read it live](#verify-it-yourself) |
| **3. Loan** | The pool sends the dollars (USDC). The contract keeps the collateral. | [70 USDC](https://stellar.expert/explorer/testnet/tx/4224d9c7996f72bd969ecfb790895d67ed8d7b423050ac69a85bf2a56eb324d9) |
| **4. Repayment** | The debt closes and the client withdraws the bonds. | [repaid](https://stellar.expert/explorer/testnet/tx/2be896952c15a84ddbc62b3a30792ecba49aed2ab0e7e0ac51b8e98b97b80737), [withdrawn](https://stellar.expert/explorer/testnet/tx/e14d6b5472cdaef65b0e64adaa7fdb76cbd071869b26e24e5b13a611ab291caf) |

CETES are Mexican Treasury bills. The tokens used here come from the issuer's sandbox.

**If the collateral loses value.** When a loan's health drops below 100, anyone can repay up to
half of the debt per call and receive collateral worth that amount plus 6.4 %. It costs the borrower
8 %: the other 1.6 % goes to the protocol. The rest of the collateral stays with the borrower.
[One of these](https://stellar.expert/explorer/testnet/tx/2f4eae27e7ba653c9bb12e82c6d9f079d2e667304c6f6904c80b36a2d5f3f7c4),
on the previous version of the contract, took a loan from 99 back to 120.

**The lending pool never sees the score.** It receives an ordinary request, so the credit policy
works in front of a lending market that was never designed for it. Full design:
[architecture](docs/ARCHITECTURE.md).

### Reputation actually changes the credit

Every loan writes the score and the limit it was given into its own transaction, where anyone can
read them:

| Loan | Score | Limit |
|---|---|---|
| [100 USDC](https://stellar.expert/explorer/testnet/tx/e85cb1a6f9786ff95068c80acb9ca56da3a70670f371c0167b09526f68d78692) | 850 | 85 % |
| [70 USDC](https://stellar.expert/explorer/testnet/tx/4224d9c7996f72bd969ecfb790895d67ed8d7b423050ac69a85bf2a56eb324d9) | 400 | 60 % |

With everything else equal, only the score moves the limit. On 8 August 2026 two accounts deposited
the same collateral and were read in the same block, on the same contract:

| Account | Collateral | Score | Limit | Most it could borrow |
|---|---|---|---|---|
| `GC6IPCM3…` | [1,000 XLM](https://stellar.expert/explorer/testnet/tx/787a44ad68998cdeca21d0fda19970a70b08c3b594cf0af73b7a246e6b33d0e4) | 650 | 75 % | 122.3133480 USDC |
| `GDESGH52…` | [1,000 XLM](https://stellar.expert/explorer/testnet/tx/98c0ea45007a18838640e78064505129477a469b9e2e721340116897aa0c842f) | 850 | 85 % | 138.6217944 USDC |

138.6217944 ÷ 122.3133480 = 1.1333…, exactly 85 ÷ 75. The
[full record](audit/08_POOL_ACTIVATION.md) has the reads. Those two accounts have since withdrawn
their collateral.

### The admin cannot trap funds

Pausing the contract stops new deposits and new loans, and nothing else. Repaying, withdrawing and
liquidating never read the pause flag. On testnet the admin
[paused the contract](https://stellar.expert/explorer/testnet/tx/e8803f60719d78e29dfcc4b593b8e687e4c93d2c49092701d132ef3dc9d12a82)
and, twenty seconds later, the user
[withdrew the 800 XLM they had left](https://stellar.expert/explorer/testnet/tx/d370b84aab83cce899a3d944e7f9916520a202bdc4a4258e4a465d6006b6ba32).
The full list of what the admin can and cannot do is in the
[controller's README](contracts/margin-controller/README.md#what-the-admin-can-and-cannot-do).

## What is live right now

On Stellar testnet. If another document disagrees with this table, this table is right.

| Contract | Address | What it does |
|---|---|---|
| **margin-controller** | [`CCQDYAIN…NYJ6`](https://stellar.expert/explorer/testnet/contract/CCQDYAINLCBYBVMU4TAESACSMX4KTMSK3UFTHYIOLBIFBFPF2LCYNYJ6) | Sets each client's limit and keeps their accounts, in front of the pool. Lends USDC |
| **margin-controller**, peso debt | [`CARG2RUN…XT7G`](https://stellar.expert/explorer/testnet/contract/CARG2RUNATN53FU6AGIWD2UE4ZPOUOLNUDIUECO3DSZMUNBYUEOAXT7G) | The same code, lending a Mexican peso token. [First loan](https://stellar.expert/explorer/testnet/tx/f004cd528be63b5ab1b7094250ba10b9e89c4fe60141ba36607535cd00630dee) on 28 December 2026 |
| **oracle-aggregator** | [`CCG6EAGO…FQH4`](https://stellar.expert/explorer/testnet/contract/CCG6EAGO3VJIEP6DCY3WTNCNO4KCBQM2D6TXSAFOFRV67ZSBBXX2FQH4) | Price feed (SEP-40). It refuses old prices, and changing a source takes 48 hours |
| **Vigente pool** | [`CDYUHA3T…HNUI`](https://stellar.expert/explorer/testnet/contract/CDYUHA3TPDCAP5FAJMVPMFDW35ZCPSUV2ND2K2G5EB3QYMUDERKPHNUI) | Isolated Blend pool with the liquidity. It takes its prices only from our feed |
| **vigente-badge** | [`CDLLO7QE…HWVD`](https://stellar.expert/explorer/testnet/contract/CDLLO7QEPX2FGOF4VVEV7ISD7PL6FGEBO4N7XMGSIPVULOW43DZRHWVD) | Holds each account's score in a token that cannot be transferred. Issuing one takes 3 of 5 signatures |

None of our contracts can be upgraded: a fix is a new deployment, and users move to it by choice.
Full addresses, assets, earlier versions and every published transaction:
[deployments](docs/DEPLOYMENTS.md).

## Verify it yourself

These commands only read. They need the
[Stellar CLI](https://developers.stellar.org/docs/tools/cli/install-cli) and the address of any
funded testnet account, no keys.

```bash
ME=<YOUR_ACCOUNT>
CONTROLLER=CCQDYAINLCBYBVMU4TAESACSMX4KTMSK3UFTHYIOLBIFBFPF2LCYNYJ6
POOL=CDYUHA3TPDCAP5FAJMVPMFDW35ZCPSUV2ND2K2G5EB3QYMUDERKPHNUI
ORACLE=CCG6EAGO3VJIEP6DCY3WTNCNO4KCBQM2D6TXSAFOFRV67ZSBBXX2FQH4
CETES=CC72F57YTPX76HAA64JQOEGHQAPSADQWSY5DWVBR66JINPFDLNCQYHIC
ask() { stellar contract invoke --network testnet --source-account "$ME" --send=no --id "$@"; }

# The limits live on-chain: 85 % from 800 points, 75 % from 550, 60 % from 300
ask $CONTROLLER -- get_tier_ltv

# The pool is active (status 0) and takes its prices from our feed
ask $POOL -- get_config

# The bonds have a price right now: US dollars, 14 decimals
ask $ORACLE -- lastprice --asset "{\"Stellar\":\"$CETES\"}"
```

## Integrate

**Read a score from your contract.** The badge is open to any Soroban contract: no permission, no
registration, no token.

```rust
#[contractclient(name = "BadgeClient")]
pub trait VigenteBadge {
    fn is_defaulted(env: Env, borrower: Address) -> bool;
    fn get_score(env: Env, borrower: Address) -> Option<u32>;
}
```

[Interface](contracts/vigente-badge/INTERFACE.md) ·
[an example that compiles](examples/integration-snippet/) ·
[ABI](docs/integration/abi-v3.json)

**Lend to your clients through the controller.** `deposit_collateral`, `borrow`, `repay` and
`withdraw_collateral` move the loan; `max_borrow` and `health` show where it stands.
[Functions and error codes](contracts/margin-controller/README.md).

**Do you run a platform?** [Ask for a 20-minute call](https://vigenteprotocol.tech/en#contact) and
we look together at whether it fits your clients. A TypeScript kit and a step-by-step guide are the
next thing we build ([plan](docs/OPEN_TESTNET_SPRINT.md)).

## Status and roadmap

The full credit cycle runs on testnet with limits by score, proportional liquidation, caps per
client and per asset, and our own price feed. What is not there yet:

- an external security audit, and mainnet, which waits for it;
- outside users: every account so far is ours;
- interest for the borrower: the contract tracks principal only;
- independent signers: our own service calculates and signs the score;
- repayments that raise the score;
- a borrowing interface: today it takes contract calls.

Next, in this order:

1. **An open testnet.** An outside developer goes from an empty account to a repaid loan with only
   a public guide. [Plan and changelog](docs/OPEN_TESTNET_SPRINT.md).
2. **A first pilot platform,** on testnet, with its own clients or its own treasury.
3. **What that pilot needs:** interest, production ramps and monitoring.
4. **An external audit, and then a capped mainnet.**

The complete list, with the open findings and the testnet settings: [status](docs/STATUS.md).

## Security

The review so far is internal, by the author of the code. It is published with the findings that are
still open: [register](audit/12_FINDINGS_CLOSED.md) ·
[full report](audit/10_SECURITY_REVIEW_REPORT.md) · [post-mortem](audit/11_POSTMORTEM.md).

If you find a problem, write to lucas.cifuentes@vigenteprotocol.tech before publishing it.

## Run the tests

```bash
for c in vigente-badge oracle-aggregator margin-controller; do
  (cd contracts/$c && cargo test -j 1)
done
```

192 tests across the three contracts, all passing on 28 December 2026. Each contract is its own
crate; there is no Cargo workspace. For the website, see [`web/`](web/README.md).

## Documentation

| | |
|---|---|
| [Status](docs/STATUS.md) | What works, what is missing, open findings |
| [Architecture](docs/ARCHITECTURE.md) | How the pieces fit, and what is trusted |
| [Deployments](docs/DEPLOYMENTS.md) | Every address, version and published transaction |
| [Open testnet plan](docs/OPEN_TESTNET_SPRINT.md) | What is being built now, with its changelog |
| [Market](docs/MARKET_ANALYSIS.md) | What we measured about lending against bonds on Stellar |
| [Team](docs/TEAM.md) | Who does what |
| [All documents](docs/README.md) | Index, including the audit folder and older records |

## Team and contact

Two people build Vigente from Chile, a founder and a CTO. You talk directly to the ones writing the
contracts.

lucas.cifuentes@vigenteprotocol.tech · [X](https://x.com/vigenteprotocol) ·
[vigenteprotocol.tech](https://vigenteprotocol.tech/en)

[MIT license](LICENSE). An independent project, not affiliated with, sponsored or endorsed by the
Stellar Development Foundation.
