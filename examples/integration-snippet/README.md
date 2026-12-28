# Example: read a borrower's score from your Soroban contract

A small contract that decides on a loan with the borrower's badge. It takes two reads:

```rust
#[contractclient(name = "BadgeClient")]
pub trait VigenteBadge {
    fn is_defaulted(env: Env, borrower: Address) -> bool;
    fn get_score(env: Env, borrower: Address) -> Option<u32>;
}

let badge = BadgeClient::new(&env, &badge_contract_address);
if badge.is_defaulted(&borrower) { panic!("borrower is in default"); }
let score = badge.get_score(&borrower).unwrap_or(0);
// your policy here
```

## Run it

```bash
cd examples/integration-snippet
cargo test          # 2 tests: approval scaled by score, and refusal after a default
```

## Point it at the badge on testnet

```
CDLLO7QEPX2FGOF4VVEV7ISD7PL6FGEBO4N7XMGSIPVULOW43DZRHWVD
```

Build and deploy your contract, then `initialize` it with that address. Every read function, the
types and what you trust when you read a score:
[`contracts/vigente-badge/INTERFACE.md`](../../contracts/vigente-badge/INTERFACE.md).

For a complete contract that reads the badge, with limits by score, liquidation and defaults, see
[`contracts/margin-controller`](../../contracts/margin-controller/), which runs on testnet.

Reading needs no permission, registration or token. This is an example, not audited code: do not put
real money behind it.
