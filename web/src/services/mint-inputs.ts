/**
 * Vigente Protocol — server-side inputs for a badge mint
 *
 * The score and the account age that the oracles sign must be computed here,
 * from Horizon, and never taken from the request body. Before this module,
 * /api/mint-v3 and /api/oracle/sign-threshold signed whatever score and age
 * the caller sent.
 *
 * Scale: the scoring engine returns 0–100 (tiers at 30 / 55 / 80). The badge
 * and the margin controller use 0–1000 (tiers at 300 / 550 / 800), so the
 * engine score is multiplied by 10. On testnet a low score is raised to the
 * entry tier, so a brand-new account can go through the walkthrough; on any
 * other network there is no floor.
 */

import { Networks, NotFoundError } from "@stellar/stellar-sdk";
import { HORIZON_URL, scoreFromStellar } from "./horizon-scoring";

/** Network the mints are signed for. Shared by every route that mints. */
export const NETWORK_PASSPHRASE = process.env.NETWORK_PASSPHRASE || Networks.TESTNET;

/** Engine scores run 0–100; the contract ladder runs 0–1000. */
const ENGINE_SCORE_MAX = 100;
const ENGINE_TO_CONTRACT = 10;

/** Lowest tier on the controller's ladder (60 % LTV). Testnet floor. */
export const TESTNET_ENTRY_SCORE = 300;

/** Badge lifetime when the caller asks for none, and the most it may ask for. */
export const DEFAULT_BADGE_DAYS = 90;
export const MAX_BADGE_DAYS = 365;

const U32_MAX = 0xffff_ffff;
const SECONDS_PER_DAY = 24 * 60 * 60;

/** What the mint needs from a score source: the engine score and the age. */
export interface ScoreSourceResult {
  score: { totalScore: number };
  features: { account_age_days: number };
}

/** Injected in tests; defaults to the Horizon-backed scorer. */
export type ScoreSource = (pubkey: string) => Promise<ScoreSourceResult>;

export interface MintInputs {
  /** The engine's 0–100 score, kept for display and logs. */
  engineScore: number;
  /** The score the oracles sign, on the contract's 0–1000 scale. */
  score: number;
  /** Account age in days, read from Horizon. */
  accountAgeDays: number;
}

export function isTestnetPassphrase(passphrase: string): boolean {
  return passphrase === Networks.TESTNET;
}

/**
 * Converts an engine score (0–100) to the contract scale (0–1000). Rounds,
 * clamps to the valid range and, on testnet, applies the entry-tier floor.
 */
export function toContractScore(engineScore: number, isTestnet: boolean): number {
  if (!Number.isFinite(engineScore)) {
    throw new Error("engine score must be a finite number");
  }
  const clamped = Math.min(ENGINE_SCORE_MAX, Math.max(0, Math.round(engineScore)));
  const scaled = clamped * ENGINE_TO_CONTRACT;
  return isTestnet ? Math.max(scaled, TESTNET_ENTRY_SCORE) : scaled;
}

/**
 * Badge lifetime in days: the requested value when it is a positive integer,
 * capped at MAX_BADGE_DAYS; DEFAULT_BADGE_DAYS otherwise.
 */
export function clampExpirationDays(raw: unknown): number {
  if (typeof raw !== "number" || !Number.isInteger(raw) || raw <= 0) {
    return DEFAULT_BADGE_DAYS;
  }
  return Math.min(raw, MAX_BADGE_DAYS);
}

/**
 * Error for an expiration (seconds since epoch) outside (now, now + MAX_BADGE_DAYS],
 * or null when it is acceptable.
 */
export function expirationLimitError(expirationSec: bigint, nowSec: number): string | null {
  const now = BigInt(Math.floor(nowSec));
  if (expirationSec <= now) return "expiration must be in the future";
  if (expirationSec > now + BigInt(MAX_BADGE_DAYS * SECONDS_PER_DAY)) {
    return `expiration may be at most ${MAX_BADGE_DAYS} days ahead`;
  }
  return null;
}

/**
 * True when Horizon reported that the account does not exist. Reads the
 * SDK's structured error (or an HTTP 404 status), plus Horizon's
 * "Resource Missing" title; a "404" elsewhere in a message does not count.
 */
export function isAccountNotFoundError(err: unknown): boolean {
  if (err instanceof NotFoundError) return true;
  if (!(err instanceof Error)) return false;
  const status = (err as { response?: { status?: unknown } }).response?.status;
  if (status === 404) return true;
  return err.message.includes("Resource Missing");
}

/**
 * Throws when the Horizon being read belongs to a different network than the
 * one the mint is signed for: a mainnet badge must never be scored from
 * testnet history, which anyone can farm for free with Friendbot.
 */
function assertHorizonMatchesNetwork(networkPassphrase: string, horizonUrl: string): void {
  const horizonIsTestnet = /testnet/i.test(horizonUrl);
  if (horizonIsTestnet !== isTestnetPassphrase(networkPassphrase)) {
    throw new Error("HORIZON_URL and NETWORK_PASSPHRASE point to different networks");
  }
}

/**
 * Computes the score and account age for a mint from the score source
 * (Horizon by default). Throws if the source fails (for example, an account
 * that does not exist) or returns an age that does not fit the contract's u32.
 */
export async function computeMintInputs(
  borrower: string,
  networkPassphrase: string,
  source: ScoreSource = scoreFromStellar,
  horizonUrl: string = HORIZON_URL,
): Promise<MintInputs> {
  assertHorizonMatchesNetwork(networkPassphrase, horizonUrl);
  const result = await source(borrower);
  const engineScore = result.score.totalScore;
  const accountAgeDays = result.features.account_age_days;
  if (!Number.isInteger(accountAgeDays) || accountAgeDays < 0 || accountAgeDays > U32_MAX) {
    throw new Error("account age must be a non-negative integer that fits in u32");
  }
  return {
    engineScore,
    score: toContractScore(engineScore, isTestnetPassphrase(networkPassphrase)),
    accountAgeDays,
  };
}
