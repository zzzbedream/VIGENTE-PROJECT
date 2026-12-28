# margin-controller

The contract that decides how much each client can borrow. It keeps every client's collateral and
debt, reads their score from [`vigente-badge`](../vigente-badge/) and their collateral's price from
[`oracle-aggregator`](../oracle-aggregator/), and then sends an ordinary request to an isolated Blend
pool, which never sees the score.

This page describes version 4, the one deployed on testnet. Addresses:
[root README](../../README.md#what-is-live-right-now). Two instances run the same code: one lends
USDC and the other a Mexican peso token.

## Use it

Amounts are integers with the asset's seven decimals: 1 USDC is `10000000`. The user signs their own
calls.

| Call | What it does |
|---|---|
| `deposit_collateral(user, asset, amount)` | Locks collateral. Stops while paused |
| `borrow(user, amount)` | Sends the loan to the user, up to `max_borrow`. Stops while paused |
| `repay(user, amount)` | Pays principal. The amount cannot be more than the debt |
| `withdraw_collateral(user, asset, amount)` | Returns collateral, if what stays still covers the debt |
| `liquidate(liquidator, user, collateral_asset, repay_amount)` | Pays part of an unhealthy loan and receives collateral at a discount |

| Read | What it returns |
|---|---|
| `max_borrow(user)` | How much more the user can borrow now |
| `health(user)` | 100 is the limit; below that, the loan can be liquidated. Without debt, the largest `u32` |
| `ltv_bps_for(user)` | The user's limit: 8500, 7500, 6000 or 0 |
| `get_debt(user)` · `get_collateral(user, asset)` | The user's position |
| `get_tier_ltv()` · `get_collateral_assets()` · `get_user_cap(asset)` · `get_cap(asset)` | The rules in force |
| `is_paused()` · `get_config()` | The contract's state and settings |

Before the first loan, the user needs a badge with at least 300 points, and a trustline to the asset
they will receive.

## Limits

| Score | Limit |
|---|---|
| 800 to 1,000 | 85 % |
| 550 to 799 | 75 % |
| 300 to 549 | 60 % |
| Under 300, no badge, or in default | no credit |

```
can borrow = value of the collateral, in the debt asset × limit − debt
health     = value of the collateral, in the debt asset × limit × 100 ÷ debt
```

**If the badge expires with a loan open,** the position is valued at the lowest tier, 60 %. A client
near a higher limit has to renew the badge first.

## Liquidation

It starts when health is below 100. Anyone can do it.

| | Of the amount repaid |
|---|---|
| The liquidator receives collateral worth | 106.4 % |
| The protocol keeps collateral worth | 1.6 % |
| The borrower pays, in total | 108 % |

- At most half of the debt per call. It can be repeated until health is 100 or more.
- The rest of the collateral stays with the borrower, who can withdraw it.
- Nobody can liquidate their own loan.
- If the collateral is worth less than the debt, all of it is taken without a penalty, the difference
  is recorded as bad debt, and the borrower's badge is marked as a default.

These numbers are constants. The admin cannot change them.

## What the admin can and cannot do

| The admin can | The admin cannot |
|---|---|
| Pause new deposits and new loans | Pause repayments, withdrawals or liquidations: they never read the flag |
| Propose new tiers. They wait 48 hours, and then anyone can apply them | Apply them earlier, or set a tier below 50 % or above 90 % |
| Change the caps per user and per asset, for new deposits | Use a cap to block a withdrawal, a repayment or a liquidation |
| List a new collateral asset, always with a cap per user | List one without that cap |
| Collect collateral already taken in liquidations, to an address fixed at deployment | Choose another destination, or touch an open position |
| Hand over the role, in two steps | Change the code: there is no upgrade function |

Today the admin is a single key, and the fixed address is that same account. Before mainnet the role
has to move to several keys (finding M-07).

The admin of the badge is a different key. It can mark defaults through a contract it authorises. A
borrower marked that way keeps the limit of their loan for 48 hours, and after that the position is
valued at the lowest tier.

## Errors

Every failure has a number. These are the ones an integrator will meet:

| Code | Name | What happened |
|---|---|---|
| 2 | `UserCapExceeded` | The deposit goes over the cap per user |
| 9 | `AssetCapExceeded` | The deposit goes over the cap of the asset |
| 8 | `AmountNotPositive` | The amount is zero or negative |
| 10 | `WithdrawExceedsCollateral` | More than the user has in that asset |
| 11 | `PositionWouldBeUnhealthy` | That collateral is covering a debt |
| 12 | `BorrowerInDefault` | The badge has a default on record |
| 13 | `ScoreBelowMinimumTier` | The score is under 300 |
| 14 | `ExceedsCreditLimit` | More than the collateral and the score allow |
| 15 | `RepayExceedsDebt` | More than the debt: read `get_debt` first |
| 18 | `ContractPaused` | New deposits and loans are stopped |
| 19 | `AssetNotAllowlisted` | The asset is not accepted as collateral |
| 20, 21, 22 | `OracleNoPrice`, `OracleInvalidPrice`, `OraclePriceStale` | There is no price that can be trusted right now |
| 35 | `NoActiveBadge` | There is no badge, or it expired |
| 43 | `CollateralNotBacked` | The pool holds less of that asset than our books say |
| 1, 5, 6, 16, 17 | `SelfLiquidation`, `RepayExceedsCloseFactor`, `SeizeExceedsCollateral`, `NoDebtToLiquidate`, `PositionIsHealthy` | For liquidators |

The complete list is in [`src/lib.rs`](src/lib.rs). Codes from 44 on belong to functions that are
written and not deployed.

## Known limits

- **It tracks principal only.** The pool charges interest on the total position, and the borrower does
  not pay it. After the last loan is repaid, a small residue can stop the last withdrawal until
  someone calls `sweep_interest`.
- **The cap of `sweep_interest` uses the wrong scale,** so it does not limit anything today. No funds
  can be taken out through it. Detail in the [register](../../audit/12_FINDINGS_CLOSED.md).
- **The tiers are not compared with the pool's factors** for each asset, only with a global maximum.
- **All users share one position in the pool.** Caps limit how far one user's problem can reach the
  others.

## Build, test and deploy

```bash
cargo test -j 1
cargo build --target wasm32-unknown-unknown --release
stellar contract optimize --wasm target/wasm32-unknown-unknown/release/margin_controller.wasm
```

A new instance needs `init`, with the values of `InitConfig` in [`src/lib.rs`](src/lib.rs), and then
the badge's admin has to authorise it with `add_vault`. Without that second step, an insolvent
liquidation still completes and the default is not recorded.
