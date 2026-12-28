# Deployments

Every address, version and published transaction. All of it is on Stellar testnet
(`Test SDF Network ; September 2015`). Read on-chain on 28 December 2026.

The Stellar Development Foundation can reset testnet. If it does, these addresses and links stop
working and we publish new ones here.

## Current contracts

| Contract | Address |
|---|---|
| margin-controller (v4), lends USDC | [`CCQDYAINLCBYBVMU4TAESACSMX4KTMSK3UFTHYIOLBIFBFPF2LCYNYJ6`](https://stellar.expert/explorer/testnet/contract/CCQDYAINLCBYBVMU4TAESACSMX4KTMSK3UFTHYIOLBIFBFPF2LCYNYJ6) |
| margin-controller (v4), lends MEXe, a Mexican peso token | [`CARG2RUNATN53FU6AGIWD2UE4ZPOUOLNUDIUECO3DSZMUNBYUEOAXT7G`](https://stellar.expert/explorer/testnet/contract/CARG2RUNATN53FU6AGIWD2UE4ZPOUOLNUDIUECO3DSZMUNBYUEOAXT7G) |
| oracle-aggregator, in the pool's oracle slot | [`CCG6EAGO3VJIEP6DCY3WTNCNO4KCBQM2D6TXSAFOFRV67ZSBBXX2FQH4`](https://stellar.expert/explorer/testnet/contract/CCG6EAGO3VJIEP6DCY3WTNCNO4KCBQM2D6TXSAFOFRV67ZSBBXX2FQH4) |
| oracle-aggregator, for bonds and pesos | [`CCJK4TIJYOR7FIIAP5GDI6K76JVJBU35JH3TIJCHATSUZV4IA7LHYVS4`](https://stellar.expert/explorer/testnet/contract/CCJK4TIJYOR7FIIAP5GDI6K76JVJBU35JH3TIJCHATSUZV4IA7LHYVS4) |
| oracle-aggregator, for the test vault share | [`CDZN6GYU5BPQF6VSNPWQFQWPJEM6R3YGC3PJILQYUECC53RB4RSJKEBB`](https://stellar.expert/explorer/testnet/contract/CDZN6GYU5BPQF6VSNPWQFQWPJEM6R3YGC3PJILQYUECC53RB4RSJKEBB) |
| Vigente pool, an isolated Blend V2 pool | [`CDYUHA3TPDCAP5FAJMVPMFDW35ZCPSUV2ND2K2G5EB3QYMUDERKPHNUI`](https://stellar.expert/explorer/testnet/contract/CDYUHA3TPDCAP5FAJMVPMFDW35ZCPSUV2ND2K2G5EB3QYMUDERKPHNUI) |
| vigente-badge (v3) | [`CDLLO7QEPX2FGOF4VVEV7ISD7PL6FGEBO4N7XMGSIPVULOW43DZRHWVD`](https://stellar.expert/explorer/testnet/contract/CDLLO7QEPX2FGOF4VVEV7ISD7PL6FGEBO4N7XMGSIPVULOW43DZRHWVD) |

Prices come from [Reflector](https://reflector.network), a third party:
`CCYOZJCOPG34LLQQ7N24YXBM7LL62R7ONMZ3G6WZAAYPB5OYKOMJRN63` for USDC and XLM, and
`CCSSOHTBL3LEWUCBBEB5NJFC2OKFRC74OWEIJIZLRJBGAAU4VMU5NV4W` for the peso.

## Assets in the pool

| Asset | Role | Address | How it is priced |
|---|---|---|---|
| USDC, Blend's testnet token | debt; collateral on the peso controller | `CAQCFVLOBK5GIULPNZRGATJJMIZL5BSP7X5YJVMGCPTUEPFM4AVSRCJU` | Reflector |
| XLM | collateral | `CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC` | Reflector |
| CETES, issuer's sandbox | collateral | `CC72F57YTPX76HAA64JQOEGHQAPSADQWSY5DWVBR66JINPFDLNCQYHIC` | the bond's accrued value in pesos, converted with Reflector's peso price |
| MEXe, issuer's sandbox | debt on the peso controller | `CDIUH2SWMWZ3PEVPBUG42DS57WQ3O5OVBJ2JBIE7NTNBQ7BCVUHVZ4Y7` | Reflector's peso price |
| Test vault share, issued by us | collateral, no price today | `CAV4P2ZVQRP5WPANW3VWO45BFJMWIID57OBBHUUPNR7ONGLD7SI4WFA5` | a value attested by the vault, now past its validity window |

A Blend pool's oracle slot cannot be changed after deployment, so this pool takes its prices from
`CCG6EAGO…` for good. That contract is older than our bond pricing, so it passes the question to the
newer aggregators through routes. Changing a route takes 48 hours.

## Earlier versions of the controller

None of our contracts can be upgraded: there is no `update_current_contract_wasm` in this
repository. A fix is a new deployment, and users move to it by choice. Earlier versions stay live so
that published evidence can still be checked.

| Version | Address | Until | Why it was replaced |
|---|---|---|---|
| v3 | [`CAH2BHAE…C75W`](https://stellar.expert/explorer/testnet/contract/CAH2BHAEBYUCVQ4UQGNZKCLDD2KLP7GY3F2PWMNMXOZ7S54WLHG3C75W) | 28 October 2026 | Interest from the pool was not tracked (N-01) and the protocol's share of liquidations could not be collected (N-02). It still holds test positions |
| v2 | [`CCZNOV65…OCLJ`](https://stellar.expert/explorer/testnet/contract/CCZNOV65BYYMJP35CJDBRSUE5S6HRAW4R2MCB7LY4SVOXOHJKWK7OCLJ) | 2 September 2026 | A paused badge could block liquidations (M-02), liquidations took the whole position (M-03), and there was no cap per user (M-04). 10 XLM stay locked in it because of N-01 |
| v1 | [`CA4SFW73…CHDV`](https://stellar.expert/explorer/testnet/contract/CA4SFW7354P7AR6JQWLPNP4LUAH74KILBWMM2KFOJUJAOUM74XCMCHDV) | August 2026 | It ran on Blend's own testnet pool. Same code as v2, which points to our pool |
| v0 | [`CAZ2JITV…S3FC`](https://stellar.expert/explorer/testnet/contract/CAZ2JITV36BJ5FO3UYM5XS32CISZ3JUCLW4GWYLGDUXHOGNJHELTS3FC) | July 2026 | Findings of the first security review |

v4 made the cap per user mandatory when an asset is listed, gave every failure a numbered error,
and added `sweep_interest` and `sweep_seized`. It is the first version to hold a tokenized
government bond as collateral.

**The source code is ahead of v4.** Reporting an issuer freeze and covering recorded bad debt are
written and tested, and not deployed. Neither is the 48-hour delay on changing the badge's signers.

## Published transactions

| What it shows | Transactions |
|---|---|
| A loan against tokenized bonds: 2,000 CETES deposited, 70 USDC borrowed (28 October 2026) | [`296c8281`](https://stellar.expert/explorer/testnet/tx/296c82812ac0b92de2be8175917f65230240339b1c20f831f509a6ca80d5e95f) · [`4224d9c7`](https://stellar.expert/explorer/testnet/tx/4224d9c7996f72bd969ecfb790895d67ed8d7b423050ac69a85bf2a56eb324d9) |
| The same loan repaid and the 2,000 CETES withdrawn (28 December 2026) | [`2be89695`](https://stellar.expert/explorer/testnet/tx/2be896952c15a84ddbc62b3a30792ecba49aed2ab0e7e0ac51b8e98b97b80737) · [`e14d6b54`](https://stellar.expert/explorer/testnet/tx/e14d6b5472cdaef65b0e64adaa7fdb76cbd071869b26e24e5b13a611ab291caf) |
| First loan in a peso token: 80 CETES deposited, 50 MEXe borrowed (28 December 2026) | [`23b1340b`](https://stellar.expert/explorer/testnet/tx/23b1340b1323249c4eeaa7ad97197199666ba1e2f190a0f0bde0a3a300c5028d) · [`f004cd52`](https://stellar.expert/explorer/testnet/tx/f004cd528be63b5ab1b7094250ba10b9e89c4fe60141ba36607535cd00630dee) |
| Partial liquidation on v3: health went from 99 to 120 (19 October 2026) | [`2f4eae27`](https://stellar.expert/explorer/testnet/tx/2f4eae27e7ba653c9bb12e82c6d9f079d2e667304c6f6904c80b36a2d5f3f7c4) |
| Our pool activated, status 2 to 0 (8 August 2026) | [`00130c83`](https://stellar.expert/explorer/testnet/tx/00130c8361571de6c0d7fdd57633bd4e3698c0a1b7103d5f6425518d813c3bab) |
| Two accounts with different scores deposit the same 1,000 XLM (v2) | [`787a44ad`](https://stellar.expert/explorer/testnet/tx/787a44ad68998cdeca21d0fda19970a70b08c3b594cf0af73b7a246e6b33d0e4) · [`98c0ea45`](https://stellar.expert/explorer/testnet/tx/98c0ea45007a18838640e78064505129477a469b9e2e721340116897aa0c842f) |
| Borrow, repay and withdraw (v2) | [`e85cb1a6`](https://stellar.expert/explorer/testnet/tx/e85cb1a6f9786ff95068c80acb9ca56da3a70670f371c0167b09526f68d78692) · [`a1436a2d`](https://stellar.expert/explorer/testnet/tx/a1436a2dc0a48948aee5a36179366af27e835d475fcf44f90a2f389ecc7c5305) · [`c07ed1a2`](https://stellar.expert/explorer/testnet/tx/c07ed1a2bad54897ba3cd5d057eb0fa2e6c07f49b4b2aa727255e7a9b8668e2f) |
| The admin pauses the contract, and the user withdraws everything they had left (v2) | [`e8803f60`](https://stellar.expert/explorer/testnet/tx/e8803f60719d78e29dfcc4b593b8e687e4c93d2c49092701d132ef3dc9d12a82) · [`d370b84a`](https://stellar.expert/explorer/testnet/tx/d370b84aab83cce899a3d944e7f9916520a202bdc4a4258e4a465d6006b6ba32) |

The routine transactions of each week (prices, storage extensions, settings) are in the
[testnet changelog](OPEN_TESTNET_SPRINT.md#changelog).

## Rebuilding the binaries

[`contracts/deployed-wasm-hashes.json`](../contracts/deployed-wasm-hashes.json) has the hash of each
deployed binary and says which ones match a rebuild. Both v4 controllers (`d6b5add0…`), v3 and the
bond aggregator match a rebuild **on the machine that built them**. They do not match across
machines yet: our own CI gets a different hash. That is finding M-05, half closed.

## Reading older documents

The files in [`audit/`](../audit/) cite the address that was measured on the day they were written,
and we do not update those addresses. An address there tells you where something was measured. What
is live today is only in this page and in the [README](../README.md#what-is-live-right-now).
