# Contracts

Soroban contracts of Vigente Protocol, in Rust. How they work together:
[architecture](../docs/ARCHITECTURE.md). Addresses on testnet:
[root README](../README.md#what-is-live-right-now) and [deployments](../docs/DEPLOYMENTS.md).

| Contract | What it does | Read more |
|---|---|---|
| [`margin-controller`](margin-controller/) | Sets each client's limit from their score, keeps their accounts, and talks to the pool | [guide](margin-controller/README.md), with functions and errors |
| [`oracle-aggregator`](oracle-aggregator/) | Price feed (SEP-40) for the pool and the controller | [source](oracle-aggregator/src/lib.rs), with the reasoning in the comments |
| [`vigente-badge`](vigente-badge/) | Keeps one score per account, issued with 3 of 5 signatures | [interface](vigente-badge/INTERFACE.md) for integrators |
| [`mock-usdc`](mock-usdc/) | Test token for local runs | |

## Build and test

Each contract is its own crate. There is no Cargo workspace.

```bash
cd margin-controller && cargo test -j 1        # one of them

for c in vigente-badge margin-controller oracle-aggregator; do   # all of them, from this folder
  (cd "$c" && cargo test -j 1)
done
```

`-j 1` keeps the compiler from running out of memory on small machines.

Running the tests rewrites the files in `test_snapshots/`. They include the hash of the compiled
binary, so `git status` can show them as changed. That is not a failure: what counts is the number of
tests that pass.

## Deploy

None of these contracts can be upgraded. A change is a new deployment, and users move to it by
choice, so changes are grouped.

To deploy an exact copy of something that is already on-chain, reuse its installed code instead of
compiling again:

```bash
stellar contract fetch --id <EXISTING_ID> --network testnet --out-file c.wasm
sha256sum c.wasm                       # this is the hash of the installed code
stellar contract deploy --wasm-hash <hash> --source-account <ALIAS> --network testnet
```

After deploying a controller, the admin of the badge has to authorise it. If not, an insolvent
liquidation completes and the default is not recorded:

```bash
stellar contract invoke --id <BADGE_ID> --source-account <BADGE_ADMIN> --network testnet \
  -- add_vault --vault <NEW_CONTROLLER_ID>
```

Contract storage on Soroban expires and has to be extended: see the
[runbook](scripts/RUNBOOK-ttl.md).

Two older contracts, `reference-vault` and `pyme_token_v1`, are in [`../archive/`](../archive/) with
their known defects. Do not build on them.
