# Documentation

Start with the [README](../README.md). This index has the rest.

## Current

| Document | What it answers |
|---|---|
| [Status](STATUS.md) | What works, what is missing, which findings are open |
| [Architecture](ARCHITECTURE.md) | How the pieces fit, and what is trusted |
| [Deployments](DEPLOYMENTS.md) | Every address, version and published transaction |
| [Open testnet plan](OPEN_TESTNET_SPRINT.md) | What is being built now, how each part is accepted, and the changelog |
| [Market](MARKET_ANALYSIS.md) | What we measured about lending against bonds on Stellar |
| [Team](TEAM.md) | Who does what |
| [AI disclosure](AI_DISCLOSURE.md) | Which parts were made with AI assistance |

## For integrators

| Document | What it answers |
|---|---|
| [Controller guide](../contracts/margin-controller/README.md) | Functions, limits, liquidation and error codes |
| [Badge interface](../contracts/vigente-badge/INTERFACE.md) | How to read a score from a contract or from TypeScript |
| [Example](../examples/integration-snippet/) | A contract that reads the badge, with tests |
| [ABI of the badge](integration/abi-v3.json) | For client generators |
| [Proposed standard](integration/sep-draft-credit-attestation.md) | Draft of a common interface for credit attestations |

## Security

| Document | What it answers |
|---|---|
| [Findings register](../audit/12_FINDINGS_CLOSED.md) | What was found, what is fixed and what is still open. The top of the file is current |
| [Review report](../audit/10_SECURITY_REVIEW_REPORT.md) | The full internal review of September 2026 |
| [Post-mortem](../audit/11_POSTMORTEM.md) | The 2026 incidents on Blend, our own critical findings, and what changed |
| [Incident log](qms/INCIDENT_LOG.md) | Every incident, with its cause and status |

## Records

Kept as they were written, with the addresses and figures of their date.

| Document | Date |
|---|---|
| [Our own pool](../audit/07_OWN_POOL_EVIDENCE.md) and [its activation](../audit/08_POOL_ACTIVATION.md), in Spanish | July and August 2026 |
| [Sandbox ramp](../audit/09_RAMP_CONNECTIVITY.md), in Spanish | August 2026 |
| [Threat model](THREAT_MODEL.md) of the first design | May to August 2026 |
| [Quality system](qms/README.md), in Spanish | June 2026 |
| [Repayment interception](design/REPAYMENT_INTERCEPTION.md), a design that was not built | June 2026 |
| [Engineering notes](notes/) on the badge and its signatures | May 2026 |
| [Early metrics](traction/README.md) | June 2026 |
