/**
 * Vigente Protocol — Threshold Sign API (B.6)
 *
 * POST /api/oracle/sign-threshold
 * Body: { borrower: string, expiration: string|number }
 *
 * The score and the account age are computed on this server from Horizon
 * (services/mint-inputs.ts), and the nonce is always fresh; a score, age or
 * nonce in the body is ignored. The expiration must be in the future and at
 * most MAX_BADGE_DAYS ahead.
 *
 * Returns a SignedMintRequest with k-of-n ed25519 signatures over the canonical
 * mint message. The frontend hands this payload to a relayer (or Freighter)
 * to assemble the Soroban transaction calling vigente-badge.mint() in Phase C.
 *
 * Security note: this endpoint MUST not exist in mainnet form. The threshold
 * oracle nodes are intended to run as independent processes; here they are
 * co-located for sprint demonstration. The SCF resubmission documents this
 * trade-off explicitly under docs/THREAT_MODEL.md (post-B').
 */

import { NextResponse } from "next/server";
import {
  buildSignedMintRequest,
  freshNonce,
  getOraclePubkeys,
  ORACLE_COUNT,
  ORACLE_THRESHOLD,
} from "@/services/threshold-oracle";
import { guardApiRequest, genericErrorResponse } from "@/lib/api-guard";
import {
  computeMintInputs,
  expirationLimitError,
  isAccountNotFoundError,
  NETWORK_PASSPHRASE,
  type MintInputs,
} from "@/services/mint-inputs";

const PUBKEY_RE = /^G[A-Z2-7]{55}$/;

function badRequest(detail: string, extra?: Record<string, unknown>) {
  return NextResponse.json({ error: detail, ...extra }, { status: 400 });
}

function parseExpiration(raw: unknown): bigint | null {
  if (typeof raw === "number" && Number.isFinite(raw) && raw > 0) {
    return BigInt(Math.floor(raw));
  }
  if (typeof raw === "string" && /^\d+$/.test(raw)) {
    try {
      const v = BigInt(raw);
      return v > 0n ? v : null;
    } catch {
      return null;
    }
  }
  return null;
}

export async function POST(request: Request) {
  // G.2: server-to-server only. Browsers never need to call this directly —
  // the mint-v3 relay assembles signatures internally. Reject same-origin
  // callers and force the webhook secret.
  const blocked = guardApiRequest(request, {
    allowSameOrigin: false,
    limit: 20,
  });
  if (blocked) return blocked;

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return badRequest("invalid JSON body");
  }

  const borrower = typeof body.borrower === "string" ? body.borrower.trim() : "";
  if (!borrower) return badRequest("missing required field: borrower");
  if (!PUBKEY_RE.test(borrower)) return badRequest("invalid Stellar pubkey format for borrower");

  const expiration = parseExpiration(body.expiration);
  if (expiration === null) return badRequest("expiration must be a positive integer (seconds since epoch)");
  const expirationError = expirationLimitError(expiration, Date.now() / 1000);
  if (expirationError) return badRequest(expirationError);

  // Score and account age come from Horizon, computed here. Any score or age
  // in the body is ignored on purpose. An upstream failure is a 502.
  let inputs: MintInputs;
  try {
    inputs = await computeMintInputs(borrower, NETWORK_PASSPHRASE);
  } catch (err) {
    if (isAccountNotFoundError(err)) {
      return NextResponse.json({ error: "account not found on Stellar", borrower }, { status: 404 });
    }
    return genericErrorResponse("sign-threshold", err, 502);
  }

  try {
    const signed = buildSignedMintRequest(
      borrower,
      inputs.score,
      expiration,
      inputs.accountAgeDays,
      freshNonce(),
    );
    return NextResponse.json(signed);
  } catch (err) {
    return genericErrorResponse("sign-threshold", err, 500);
  }
}

/**
 * GET /api/oracle/sign-threshold
 * Returns oracle configuration (pubkeys + threshold). Used by the deploy
 * script to call `set_oracle_keys` with the same pubkeys the signing endpoint
 * will produce signatures for.
 */
export async function GET(request: Request) {
  // G.2: deploy script only. Same gate as POST.
  const blocked = guardApiRequest(request, {
    allowSameOrigin: false,
    limit: 20,
  });
  if (blocked) return blocked;

  const pubkeys = getOraclePubkeys().map((b) => b.toString("hex"));
  return NextResponse.json({
    threshold: ORACLE_THRESHOLD,
    oracleCount: ORACLE_COUNT,
    pubkeysHex: pubkeys,
  });
}
