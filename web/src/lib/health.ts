/**
 * La cuenta del contrato, para el simulador de la portada.
 *
 * margin-controller: salud = limite x 100 / deuda, entero hacia abajo, y se
 * puede liquidar con menos de 100. Se calcula en enteros para que el redondeo
 * sea el mismo que en la cadena.
 */

export interface Tier {
  /** Puntaje desde el que rige el tramo. */
  from: number;
  /** Limite sobre el valor de la garantia, en puntos base. */
  ltvBps: number;
}

/** Escalera leida del contrato vigente: 300 → 60 %, 550 → 75 %, 800 → 85 %. */
export const TIERS: readonly Tier[] = [
  { from: 0, ltvBps: 0 },
  { from: 300, ltvBps: 6000 },
  { from: 550, ltvBps: 7500 },
  { from: 800, ltvBps: 8500 },
];

export const LIQUIDATION_HEALTH = 100;
const NEAR_LIMIT_HEALTH = 115;

export type HealthState = "none" | "healthy" | "near" | "liquidatable";

export const maxLoan = (collateral: number, ltvBps: number): number =>
  Math.floor((collateral * ltvBps) / 10_000);

export function healthOf(input: {
  collateral: number;
  dropPct: number;
  ltvBps: number;
  debt: number;
}): number | null {
  if (input.debt <= 0) return null;
  const value = (input.collateral * (100 - input.dropPct)) / 100;
  return Math.floor((maxLoan(value, input.ltvBps) * 100) / input.debt);
}

export function healthState(health: number | null): HealthState {
  if (health === null) return "none";
  if (health < LIQUIDATION_HEALTH) return "liquidatable";
  return health < NEAR_LIMIT_HEALTH ? "near" : "healthy";
}
