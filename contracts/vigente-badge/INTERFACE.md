# Vigente Credit Oracle — Interface v1

How to read a borrower's score and defaults from the `vigente-badge` contract. Any Soroban contract
or off-chain client can do it: no permission, no token, no registration. It runs on Stellar testnet
only.

| | |
|---|---|
| **Contract ID (testnet)** | `CDLLO7QEPX2FGOF4VVEV7ISD7PL6FGEBO4N7XMGSIPVULOW43DZRHWVD` |
| **Deployed WASM sha256** | `60fe64dc480893e28a54d35d544bc0344666e5e9f7cda6851f38ec6cc6d66c80` |
| **Network** | Stellar Testnet (`Test SDF Network ; September 2015`) |
| **Explorer** | [stellar.expert/explorer/testnet/contract/CDLLO7QE…](https://stellar.expert/explorer/testnet/contract/CDLLO7QEPX2FGOF4VVEV7ISD7PL6FGEBO4N7XMGSIPVULOW43DZRHWVD) |
| **Interface version** | v1 — see [Versioning policy](#6-versioning-policy) |
| **Who reads it today** | our own [`margin-controller`](../margin-controller/), on testnet |
| **Smallest example** | [`examples/integration-snippet`](../../examples/integration-snippet/), with tests |

---

## 1. Consumer Interface (stable, public, read-only)

These seven functions are the ones to build on. They require no authorization, cost nothing when
simulated, and their signatures will not change within v1.

### `is_defaulted(borrower: Address) -> bool`

Returns `true` if the borrower has an immutable `DefaultBadge` record OR an
active badge marked `slashed`. This is the primary risk gate — **call this
first** before extending any credit.

```rust
if badge_client.is_defaulted(&borrower) {
    panic!("borrower is in default");
}
```

### `get_score(borrower: Address) -> Option<u32>`

Returns the borrower's credit score in `[0, 1000]`, or `None` when:
- no badge exists for this address,
- the badge has been slashed, or
- the badge has expired (`now > expires_at`).

A `None` is **not** an error — treat it as "no usable credit signal".

Our server calculates the score from the public Stellar history of the account. It does not read
repayments yet.

### `get_badge(borrower: Address) -> Option<CreditBadge>`

Full badge details when active and valid (same `None` semantics as
`get_score`):

```rust
pub struct CreditBadge {
    pub score: u32,            // 0-1000
    pub issued_at: u64,        // ledger timestamp
    pub expires_at: u64,       // ledger timestamp
    pub data_hash: BytesN<32>, // SHA-256 privacy commitment over attested data
    pub slashed: bool,         // always false when returned via this getter
}
```

### `get_default(borrower: Address) -> Option<DefaultBadge>`

The default record, if one exists. It survives the expiry of the badge, and the contract has no
function to delete it.

```rust
pub struct DefaultBadge {
    pub score_at_default: u32,
    pub defaulted_at: u64,     // ledger timestamp
    pub slashed_by: Address,   // the vault that initiated the slash
    pub reason: u32,           // 0=unspecified 1=non_payment 2=fraud 3=collateral_shortfall
}
```

### `get_oracle_keys() -> Vec<BytesN<32>>` · `get_oracle_threshold() -> u32`

The public keys that can sign a score, and how many of them must sign. Today: **3 of 5**, all of them
ours. Read them before you trust a score.

### `get_min_wallet_age() -> u32`

The minimum age of an account, in days, to receive a badge. It is a control against throwaway
accounts. On testnet it is **0 today**, so that a new account can try the system; the intended value
is 30.

---

## 2. How to consume cross-contract (Rust / Soroban)

Declare a client trait with only the functions you need. Our controller reads the badge the same way:

```rust
use soroban_sdk::{contractclient, Address, Env};

#[contractclient(name = "BadgeClient")]
pub trait VigenteBadge {
    fn is_defaulted(env: Env, borrower: Address) -> bool;
    fn get_score(env: Env, borrower: Address) -> Option<u32>;
}

// In your contract logic:
let badge = BadgeClient::new(&env, &badge_contract_address);
if badge.is_defaulted(&borrower) {
    panic!("borrower is in default");
}
let score = badge.get_score(&borrower).unwrap_or(0);
// Apply your own policy on top of the score — tiering, limits, rates.
```

A complete contract that does this, with its tests, is in
[`examples/integration-snippet`](../../examples/integration-snippet/). The tests of
[`margin-controller`](../margin-controller/) cover the rest: limits by score, and a liquidation that
records a default.

## 3. How to consume off-chain (TypeScript)

Read via simulation — free, no signature needed:

```typescript
import { Contract, rpc, TransactionBuilder, BASE_FEE, Address, scValToNative } from "@stellar/stellar-sdk";

const server = new rpc.Server("https://soroban-testnet.stellar.org");
const contract = new Contract("CDLLO7QEPX2FGOF4VVEV7ISD7PL6FGEBO4N7XMGSIPVULOW43DZRHWVD");

const tx = new TransactionBuilder(await server.getAccount(anyFundedAccount), {
  fee: BASE_FEE, networkPassphrase: "Test SDF Network ; September 2015",
})
  .addOperation(contract.call("get_score", Address.fromString(borrower).toScVal()))
  .setTimeout(30)
  .build();

const sim = await server.simulateTransaction(tx);
if (rpc.Api.isSimulationSuccess(sim) && sim.result?.retval) {
  const score = scValToNative(sim.result.retval); // number | null
}
```

## 4. Write surface (NOT part of the consumer interface)

For completeness — integrators do not call these:

| Function | Access | Purpose |
|---|---|---|
| `mint(borrower, score, expiration, account_age_days, nonce, signatures)` | anyone paying gas, but requires k-of-n oracle signatures over the canonical 92-byte message | Issue a badge. Signatures come from the threshold oracle set — a relayer cannot forge them |
| `slash(caller, borrower, reason)` | authorized vaults only (`add_vault` ACL) | Burn a badge + write the immutable default record |
| `initialize`, `set_oracle_keys`, `set_min_wallet_age`, `add_vault`, `remove_vault`, `pause`, `unpause` | admin only, effective at once in the deployed version | Configuration & circuit breaker |

The canonical mint message every oracle signs:
`borrower.to_xdr() || score_be(4) || expiration_be(8) || account_age_days_be(4) || nonce(32)` = 92 bytes.

## 5. Events

| Event topic | Data | When |
|---|---|---|
| `("mint", borrower)` | `(score, issued_at, expiration)` | badge issued |
| `("slash", borrower)` | `(score, timestamp, reason, caller)` | default recorded |
| `("pause",)` / `("unpause",)` | timestamp | circuit breaker |

Indexers can rebuild every badge and default of an address from these. Loans and repayments are
events of the controller.

## 6. Versioning policy

- **v1 (current):** the seven consumer functions in §1 keep their exact
  signatures and `Option`/`bool` semantics. Additive changes (new read
  functions, new event types) do not bump the version.
- A signature or semantics change to any §1 function requires a **v2**
  deployment at a new contract ID, with v1 left running until announced
  end-of-life. Breaking silently is not an option we reserve.

## 7. What you trust when you read a score

A badge proves that at least three of the five published keys signed that exact account, score, age
and expiry. **Today the five keys are ours, and the admin of the deployed contract can replace them
at once**, so trusting a score means trusting our team. That is finding M-07 in the
[register](../../audit/12_FINDINGS_CLOSED.md), and independent signers are on the list of
[what is missing](../../docs/STATUS.md).

Defaults can be recorded only by contracts the admin has authorized. Reading is open to anyone.

---

Questions, or help to integrate: lucas.cifuentes@vigenteprotocol.tech, or
[open an issue](https://github.com/zzzbedream/VIGENTE-PROJECT/issues).
