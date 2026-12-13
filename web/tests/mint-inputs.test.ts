/**
 * Vigente Protocol — mint-inputs unit tests
 *
 * The badge's score and account age must come from our server, never from
 * the request body. These tests pin the scale conversion (engine 0–100 to the
 * contract's 0–1000 tier ladder), the testnet entry-tier floor, and that
 * computeMintInputs only uses what the score source returns.
 *
 * Offline-only: the score source is injected, so nothing hits Horizon.
 *
 * Run: cd web && npm run test:mint
 */

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as path from "node:path";
import { Networks, NotFoundError } from "@stellar/stellar-sdk";
import {
  clampExpirationDays,
  computeMintInputs,
  DEFAULT_BADGE_DAYS,
  expirationLimitError,
  isAccountNotFoundError,
  isTestnetPassphrase,
  MAX_BADGE_DAYS,
  TESTNET_ENTRY_SCORE,
  toContractScore,
  type ScoreSource,
} from "../src/services/mint-inputs";

const BORROWER = "GTESTPUBKEYTESTPUBKEYTESTPUBKEYTESTPUBKEYTESTPUBKEYTEST";
const TESTNET_HORIZON = "https://horizon-testnet.stellar.org";
const MAINNET_HORIZON = "https://horizon.stellar.org";
const DAY = 24 * 60 * 60;

function fakeSource(totalScore: number, accountAgeDays: number): ScoreSource {
  return async () => ({
    score: { totalScore },
    features: { account_age_days: accountAgeDays },
  });
}

test("engine score is scaled by 10 to the contract ladder", () => {
  assert.equal(toContractScore(42, false), 420);
  assert.equal(toContractScore(85, false), 850);
  assert.equal(toContractScore(100, false), 1000);
});

test("testnet raises a low score to the entry tier, mainnet does not", () => {
  assert.equal(TESTNET_ENTRY_SCORE, 300);
  assert.equal(toContractScore(0, true), 300);
  assert.equal(toContractScore(29, true), 300);
  assert.equal(toContractScore(0, false), 0);
  assert.equal(toContractScore(29, false), 290);
});

test("testnet keeps scores that are already above the entry tier", () => {
  assert.equal(toContractScore(55, true), 550);
  assert.equal(toContractScore(80, true), 800);
});

test("out-of-range engine scores are clamped and rounded", () => {
  assert.equal(toContractScore(150, false), 1000);
  assert.equal(toContractScore(-5, false), 0);
  assert.equal(toContractScore(29.6, false), 300);
});

test("a non-finite engine score is rejected", () => {
  assert.throws(() => toContractScore(Number.NaN, true));
  assert.throws(() => toContractScore(Number.POSITIVE_INFINITY, false));
});

test("only the testnet passphrase counts as testnet", () => {
  assert.equal(isTestnetPassphrase(Networks.TESTNET), true);
  assert.equal(isTestnetPassphrase(Networks.PUBLIC), false);
  assert.equal(isTestnetPassphrase(""), false);
});

test("computeMintInputs takes score and age from the source, for that borrower", async () => {
  const seen: string[] = [];
  const source: ScoreSource = async (pubkey) => {
    seen.push(pubkey);
    return { score: { totalScore: 0 }, features: { account_age_days: 0 } };
  };
  const inputs = await computeMintInputs(BORROWER, Networks.TESTNET, source, TESTNET_HORIZON);
  assert.deepEqual(seen, [BORROWER]);
  assert.deepEqual(inputs, { engineScore: 0, score: 300, accountAgeDays: 0 });
});

test("computeMintInputs on mainnet applies no floor", async () => {
  const inputs = await computeMintInputs(BORROWER, Networks.PUBLIC, fakeSource(57, 400), MAINNET_HORIZON);
  assert.deepEqual(inputs, { engineScore: 57, score: 570, accountAgeDays: 400 });
});

test("computeMintInputs rejects an account age that is not a u32", async () => {
  await assert.rejects(computeMintInputs(BORROWER, Networks.TESTNET, fakeSource(50, -1), TESTNET_HORIZON));
  await assert.rejects(computeMintInputs(BORROWER, Networks.TESTNET, fakeSource(50, 1.5), TESTNET_HORIZON));
  await assert.rejects(
    computeMintInputs(BORROWER, Networks.TESTNET, fakeSource(50, 0x1_0000_0000), TESTNET_HORIZON),
  );
  const atMax = await computeMintInputs(BORROWER, Networks.TESTNET, fakeSource(50, 0xffff_ffff), TESTNET_HORIZON);
  assert.equal(atMax.accountAgeDays, 0xffff_ffff);
});

test("badge lifetime defaults to 90 days and is capped at 365", () => {
  assert.equal(DEFAULT_BADGE_DAYS, 90);
  assert.equal(MAX_BADGE_DAYS, 365);
  assert.equal(clampExpirationDays(undefined), 90);
  assert.equal(clampExpirationDays(30), 30);
  assert.equal(clampExpirationDays(10_000), 365);
  assert.equal(clampExpirationDays(0), 90);
  assert.equal(clampExpirationDays(-1), 90);
  assert.equal(clampExpirationDays(1.5), 90);
  assert.equal(clampExpirationDays("30"), 90);
});

test("an account missing on Horizon is recognised from the error, not from any 404 in a message", () => {
  assert.equal(isAccountNotFoundError(new NotFoundError("Not Found", { status: 404 })), true);
  const withStatus = Object.assign(new Error("Request failed"), { response: { status: 404 } });
  assert.equal(isAccountNotFoundError(withStatus), true);
  assert.equal(isAccountNotFoundError(new Error("Resource Missing")), true);
  // A 404 inside a hash, an id or a port is not an account lookup.
  assert.equal(isAccountNotFoundError(new Error("tx 4f404ab1 failed: socket hang up")), false);
  assert.equal(isAccountNotFoundError(new Error("connect ECONNREFUSED 10.0.0.1:4040")), false);
  assert.equal(isAccountNotFoundError(new Error("Not Found")), false);
  assert.equal(isAccountNotFoundError("404"), false);
  assert.equal(isAccountNotFoundError(null), false);
});

test("computeMintInputs refuses a Horizon that does not match the network", async () => {
  await assert.rejects(computeMintInputs(BORROWER, Networks.PUBLIC, fakeSource(50, 10), TESTNET_HORIZON));
  await assert.rejects(computeMintInputs(BORROWER, Networks.TESTNET, fakeSource(50, 10), MAINNET_HORIZON));
});

test("expiration must be in the future and at most 365 days ahead", () => {
  const now = 1_800_000_000;
  assert.notEqual(expirationLimitError(BigInt(now), now), null);
  assert.notEqual(expirationLimitError(BigInt(now - 1), now), null);
  assert.equal(expirationLimitError(BigInt(now + 1), now), null);
  assert.equal(expirationLimitError(BigInt(now + 365 * DAY), now), null);
  assert.notEqual(expirationLimitError(BigInt(now + 365 * DAY + 1), now), null);
});

test("no mint route reads a score, an age or a nonce from the request body", () => {
  // The routes cannot be called offline (they need oracle keys, RPC and
  // Horizon), so this pins the invariant in their source instead.
  const routes = ["src/app/api/mint-v3/route.ts", "src/app/api/oracle/sign-threshold/route.ts"];
  for (const rel of routes) {
    const src = readFileSync(path.resolve(__dirname, "..", rel), "utf8");
    for (const field of ["body.score", "body.accountAgeDays", "body.account_age_days", "body.nonce"]) {
      assert.equal(src.includes(field), false, `${rel} reads ${field}`);
    }
    assert.ok(src.includes("computeMintInputs("), `${rel} does not call computeMintInputs`);
  }
});
