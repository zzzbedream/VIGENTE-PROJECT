/**
 * Vigente Protocol — authorize a lending contract on the badge (add_vault)
 *
 * Only an authorized contract can mark a borrower as defaulted on the
 * vigente-badge (slash). The current margin controller has to be on that
 * list, or an insolvent liquidation cannot record the default.
 *
 * The badge admin is the mother account; its secret is read from
 * .env.local and never printed.
 *
 * Simulates by default. Nothing is submitted without --send.
 *
 * Usage:
 *   cd web && npx tsx scripts/badge-add-vault.ts <C...contract>          # simulate only
 *   cd web && npx tsx scripts/badge-add-vault.ts <C...contract> --send   # submit
 */

import { config as dotenvConfig } from "dotenv";
import * as path from "path";
import { fileURLToPath } from "url";
import {
  Address,
  BASE_FEE,
  Contract,
  Keypair,
  Networks,
  TransactionBuilder,
  rpc,
} from "@stellar/stellar-sdk";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenvConfig({ path: path.resolve(__dirname, "..", ".env.local") });

const RPC_URL = process.env.RPC_URL || "https://soroban-testnet.stellar.org";
const NETWORK_PASSPHRASE = process.env.NETWORK_PASSPHRASE || Networks.TESTNET;
const BADGE_CONTRACT =
  process.env.NEXT_PUBLIC_CONTRACT_ID_V3 ||
  "CDLLO7QEPX2FGOF4VVEV7ISD7PL6FGEBO4N7XMGSIPVULOW43DZRHWVD";
const MOTHER_SECRET = process.env.VIGENTE_MOTHER_SECRET;
const CONTRACT_ID_RE = /^C[A-Z2-7]{55}$/;
const POLL_ATTEMPTS = 30;
const POLL_INTERVAL_MS = 2000;

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

const vault = process.argv[2] ?? "";
const shouldSend = process.argv.includes("--send");

if (!CONTRACT_ID_RE.test(vault)) {
  fail(`usage: badge-add-vault.ts <C...contract> [--send] (got "${vault}")`);
}
if (NETWORK_PASSPHRASE !== Networks.TESTNET) {
  fail("refusing to run: this script is for testnet only");
}
if (!MOTHER_SECRET) {
  fail("VIGENTE_MOTHER_SECRET missing from .env.local");
}
const motherSecret: string = MOTHER_SECRET;

async function main(): Promise<void> {
  const admin = Keypair.fromSecret(motherSecret);
  const server = new rpc.Server(RPC_URL);
  const badge = new Contract(BADGE_CONTRACT);

  console.log(`badge:  ${BADGE_CONTRACT}`);
  console.log(`admin:  ${admin.publicKey()}`);
  console.log(`vault:  ${vault}`);

  const account = await server.getAccount(admin.publicKey());
  const built = new TransactionBuilder(account, {
    fee: BASE_FEE,
    networkPassphrase: NETWORK_PASSPHRASE,
  })
    .addOperation(badge.call("add_vault", Address.fromString(vault).toScVal()))
    .setTimeout(180)
    .build();

  const sim = await server.simulateTransaction(built);
  if (!rpc.Api.isSimulationSuccess(sim)) {
    fail(`simulation failed: ${"error" in sim ? sim.error : "unknown"}`);
  }
  console.log("simulation: OK");

  if (!shouldSend) {
    console.log("simulate-only run: nothing submitted. Re-run with --send to submit.");
    return;
  }

  const prepared = await server.prepareTransaction(built);
  prepared.sign(admin);
  const sent = await server.sendTransaction(prepared);
  console.log(`tx hash: ${sent.hash}`);
  if (sent.status === "ERROR") {
    fail(`submission rejected: ${sent.errorResult?.result()?.toString() ?? "unknown"}`);
  }

  let resp = await server.getTransaction(sent.hash);
  for (let i = 0; i < POLL_ATTEMPTS && resp.status === "NOT_FOUND"; i++) {
    await new Promise((r) => setTimeout(r, POLL_INTERVAL_MS));
    resp = await server.getTransaction(sent.hash);
  }
  if (resp.status !== "SUCCESS") {
    fail(`tx did not succeed: ${resp.status}`);
  }
  console.log(`done. explorer: https://stellar.expert/explorer/testnet/tx/${sent.hash}`);
}

main().catch((err: unknown) => {
  console.error("error:", err instanceof Error ? err.message : String(err));
  process.exit(1);
});
