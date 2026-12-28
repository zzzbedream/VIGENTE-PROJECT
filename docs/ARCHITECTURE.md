# Architecture

Updated 28 December 2026. This describes what is deployed on Stellar testnet: version 4 of the
controller. Where the source code is ahead of the deployed contract, it says so. Addresses are in
[deployments](DEPLOYMENTS.md), and what is missing is in [status](STATUS.md).

## The idea

A lending market gives every borrower the same limit for the same collateral. Vigente puts a
contract in front of one, the **margin controller**, which sets the limit for each borrower from an
on-chain score. The lending market receives an ordinary request and never learns about the score.

That lets us use a market that already exists, Blend, without changing it. Blend keeps the
liquidity, the interest curve and its own rules. We add the credit policy.

## The pieces

```mermaid
flowchart TB
  subgraph off["Off-chain: trusted"]
    horizon["Public Stellar history<br/>of the account"] --> scoring["Scoring service<br/>0 to 1,000"]
    scoring --> signers["5 signing keys,<br/>3 must sign"]
  end
  subgraph on["On Stellar: anyone can check it"]
    badge["vigente-badge<br/>stores the score"]
    ctrl["margin-controller<br/>limits, accounts, liquidation"]
    oracle["oracle-aggregator<br/>price feed, SEP-40"]
    pool["Isolated Blend pool<br/>liquidity"]
  end
  reflector["Reflector<br/>third-party prices"]
  signers -->|"signed score"| badge
  badge -->|"score"| ctrl
  oracle -->|"prices"| ctrl
  ctrl -->|"deposit, borrow, repay, withdraw"| pool
  oracle -->|"prices"| pool
  reflector --> oracle
```

| Piece | What it is responsible for | Source |
|---|---|---|
| **margin-controller** | Who can borrow how much; each user's collateral and debt; liquidation; caps | [`contracts/margin-controller`](../contracts/margin-controller/) |
| **vigente-badge** | One score per account, in a token that cannot be transferred, plus a record of defaults | [`contracts/vigente-badge`](../contracts/vigente-badge/) |
| **oracle-aggregator** | One price per asset, or an error if it cannot trust the price | [`contracts/oracle-aggregator`](../contracts/oracle-aggregator/) |
| **Vigente pool** | The dollars that are lent. It is Blend's code, deployed for us alone | [Blend V2](https://github.com/blend-capital/blend-contracts-v2) |
| **Scoring service** | Calculating the score and collecting the signatures | [`web/src/services`](../web/src/services/) |

## A loan, step by step

```mermaid
sequenceDiagram
  actor C as Client
  participant M as margin-controller
  participant B as vigente-badge
  participant O as oracle-aggregator
  participant P as Blend pool
  C->>M: deposit_collateral(bonds)
  M->>P: supply the bonds as collateral
  C->>M: borrow(dollars)
  M->>B: score? in default?
  M->>O: price of the bonds and of the dollar
  Note over M: amount ≤ value × limit − debt, or it fails
  M->>P: borrow
  P-->>C: dollars, straight to the client
  C->>M: repay(dollars)
  M->>P: repay
  C->>M: withdraw_collateral(bonds)
  M->>P: withdraw
  P-->>C: bonds, straight to the client
```

Dollars and bonds go from the pool to the client's own account, not to ours. The client signs every
step.

## Limits

| Score | Limit, as a share of the collateral's value |
|---|---|
| 800 to 1,000 | 85 % |
| 550 to 799 | 75 % |
| 300 to 549 | 60 % |
| Under 300, no badge, or in default | no credit |

The tiers are stored in the contract. The admin can propose new ones, but they take 48 hours to
apply, and then anyone can apply them. No tier can go below 50 % or above 90 %.

**Health** is what the collateral allows divided by the debt, times 100, as a whole number. At 100
the loan is exactly at its limit. Below 100 it can be liquidated.

**A badge expires.** By default it lasts 90 days. If it expires while a loan is open, the position is
valued with the lowest tier, 60 %, so a client near a higher limit has to renew it in time.

## Liquidation

When health is below 100, anyone can call `liquidate`:

1. They repay part of the debt with their own money, at most half per call.
2. They receive collateral worth that amount plus 6.4 %.
3. Another 1.6 % stays for the protocol. The borrower's cost is the sum, 8 %.
4. The rest of the collateral stays with the borrower, who can withdraw it.

It can be repeated until health is back at 100 or more. There is no swap inside, so it does not
depend on an exchange or on its price.

If the collateral is worth less than the debt, there is nothing to share out: all of it is taken,
the difference is recorded as bad debt, and the borrower's badge is marked as a default. Any contract
on Stellar can read that mark.

These percentages are constants in the code. The admin cannot change them.

## Prices

Every price goes through our aggregator, which follows the SEP-40 standard. It has three ways of
pricing an asset:

| Way | For | How |
|---|---|---|
| Route | USDC, XLM, currencies | Asks a third-party feed, today Reflector |
| Accrual | Government bonds | Calculates the bond's value from its rate and the days that have passed, then converts the currency with a route. The admin can correct the calculated value, only upwards and by at most 1 % a day |
| Attested value | Vault shares | Reads the value attested by the vault's own oracle, and limits how fast it can go up |

A price that is missing, zero, older than 15 minutes, or too far from the last one makes the
operation fail. We prefer no price to a wrong one. The cost of that choice is that a real jump also
stops the system until the price settles or the limit is changed. This is finding H-03, still open.

Changing where a price comes from takes 48 hours, and the change is visible on-chain from the first
moment. A Blend pool can never change its price feed, so this pool and our aggregator go together.

## The score

The service reads the account's public payments of the last 180 days and gives up to 40 points for
volume, 30 for regularity and 30 for frequency, times ten. Payments to accounts it does not recognise
count 30 %, so moving money between one's own accounts earns little. No personal data is used.

Three of five keys have to sign the result, and the badge contract checks the signatures before
storing it. The signed message includes the account, the score, the account's age, the expiry date
and a number that can be used only once.

Repaying a loan does not change the score yet. It is part of [what we are building
now](OPEN_TESTNET_SPRINT.md).

## What is trusted

| You do not have to trust us about | Because |
|---|---|
| Leaving. Repayments, withdrawals and liquidations cannot be paused | Those functions never read the pause flag |
| Moving your collateral. No admin function can touch an open position | The only transfer the admin can make is of collateral already taken in liquidations, to an address fixed at deployment |
| Changing the rules overnight. Tiers and price sources wait 48 hours | The delay is in the contract, and nobody can shorten it |
| Changing the code. No contract has an upgrade function | A fix is a new deployment, and users move by choice |

| You do have to trust us about | What would reduce it |
|---|---|
| The score. We calculate it and hold the five signing keys. On the deployed badge, the admin can also replace those keys at once, and decides which contracts can record a default | Signers run by others; a method anyone can recalculate; a 48-hour delay on changing keys, already written |
| The admin keys. Each one is a single key | Keys held by more than one person |
| The third-party prices we read | More than one source |
| The code itself, which no outside firm has audited | An external audit |

We are also the admin of the pool. We can stop new deposits and loans there. Blend always lets
withdrawals and repayments through.

## When something fails

| If this happens | The system does this |
|---|---|
| A price is missing or old | Borrowing and withdrawing fail until it is back, while any loan in the pool is open. Repaying still works |
| One signing key is stolen | Nothing: three are needed |
| Three keys are stolen | The admin pauses the badge. Badges already issued stay valid |
| The issuer takes collateral back from the pool | The controller compares its books with the real balance and stops new deposits and loans against that asset |
| The controller has a bug | We deploy a new version. Users can leave the old one at any time |

## Decisions, and what they cost

- **No upgrades.** Nobody can change the rules under a user. The cost is that each fix is a new
  address and a voluntary move.
- **One position in the pool for all users.** It is what lets us use Blend as it is. The cost is that
  the pool checks that position as a whole, so a problem in one asset, such as a missing price, can
  reach everyone. Caps limit it, and separate positions are the way out.
- **Principal only.** The controller does not track the pool's interest, so today the project pays it.
  Passing it on to the borrower is still to be built.
- **The score is calculated off-chain.** A contract cannot read an account's past payments, so the
  calculation has to happen outside. The cost is trust, as the table above says.

## What Vigente is not

It is not a lending pool, a wallet, a stablecoin or an exchange. It does not hold clients' money, does
not lend its own, and does not check identities: that belongs to the platform that knows the client.
