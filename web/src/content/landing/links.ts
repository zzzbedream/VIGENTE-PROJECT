/** Pruebas publicas que enlaza la portada. Todas son de la red de pruebas. */

const TX = "https://stellar.expert/explorer/testnet/tx/";
const CONTRACT = "https://stellar.expert/explorer/testnet/contract/";
const REPO = "https://github.com/zzzbedream/VIGENTE-PROJECT";

export const PROOFS = {
  /** 2.000 CETES de prueba entran al contrato. */
  deposit: `${TX}296c82812ac0b92de2be8175917f65230240339b1c20f831f509a6ca80d5e95f`,
  /** 70 USDC de prueba contra esa garantia. */
  loan: `${TX}4224d9c7996f72bd969ecfb790895d67ed8d7b423050ac69a85bf2a56eb324d9`,
  repayment: `${TX}2be896952c15a84ddbc62b3a30792ecba49aed2ab0e7e0ac51b8e98b97b80737`,
  withdrawal: `${TX}e14d6b5472cdaef65b0e64adaa7fdb76cbd071869b26e24e5b13a611ab291caf`,
  pause: `${TX}e8803f60719d78e29dfcc4b593b8e687e4c93d2c49092701d132ef3dc9d12a82`,
  pausedWithdrawal: `${TX}d370b84aab83cce899a3d944e7f9916520a202bdc4a4258e4a465d6006b6ba32`,
  tiers: `${REPO}#reputation-actually-changes-the-credit`,
  review: `${REPO}/blob/master/audit/12_FINDINGS_CLOSED.md`,
  report: "https://redstone.finance/research/next-phase-rwa-stellar-2026/",
  repo: REPO,
  contract: `${CONTRACT}CCQDYAINLCBYBVMU4TAESACSMX4KTMSK3UFTHYIOLBIFBFPF2LCYNYJ6`,
} as const;

export type ProofId = keyof typeof PROOFS;

export const X_URL = "https://x.com/vigenteprotocol";
export const CONTACT_EMAIL = "lucas.cifuentes@vigenteprotocol.tech";
