/**
 * El simulador usa la misma cuenta que el contrato: limite x 100 / deuda, entero
 * hacia abajo, y se puede liquidar con menos de 100.
 */

import { test } from "node:test";
import assert from "node:assert/strict";
import { healthOf, healthState, maxLoan, TIERS } from "../src/lib/health";

const COLLATERAL = 100_000;
const tier75 = TIERS[2];

test("los tramos son los del contrato", () => {
  assert.deepEqual(
    TIERS.map((tier) => [tier.from, tier.ltvBps]),
    [
      [0, 0],
      [300, 6000],
      [550, 7500],
      [800, 8500],
    ],
  );
});

test("100.000 en bonos, tramo 75 % y 60.000 pedidos dan salud 125", () => {
  const health = healthOf({ collateral: COLLATERAL, dropPct: 0, ltvBps: tier75.ltvBps, debt: 60_000 });
  assert.equal(health, 125);
  assert.equal(healthState(health), "healthy");
});

test("si el bono cae 20 % la salud queda justo en el limite", () => {
  const health = healthOf({ collateral: COLLATERAL, dropPct: 20, ltvBps: tier75.ltvBps, debt: 60_000 });
  assert.equal(health, 100);
  assert.equal(healthState(health), "near");
});

test("si cae 21 % se puede liquidar, y se redondea hacia abajo", () => {
  const health = healthOf({ collateral: COLLATERAL, dropPct: 21, ltvBps: tier75.ltvBps, debt: 60_000 });
  assert.equal(health, 98);
  assert.equal(healthState(health), "liquidatable");
});

test("pedir el maximo deja la salud en 100, sin margen", () => {
  const debt = maxLoan(COLLATERAL, tier75.ltvBps);
  assert.equal(debt, 75_000);
  assert.equal(healthOf({ collateral: COLLATERAL, dropPct: 0, ltvBps: tier75.ltvBps, debt }), 100);
});

test("sin deuda no hay salud que mostrar", () => {
  const health = healthOf({ collateral: COLLATERAL, dropPct: 0, ltvBps: tier75.ltvBps, debt: 0 });
  assert.equal(health, null);
  assert.equal(healthState(health), "none");
});
