/**
 * La escultura vista de frente tiene que ser el logo, punto por punto.
 *
 * Run: cd web && npm run test:web
 */

import { test } from "node:test";
import assert from "node:assert/strict";
import { HERO_POSE, POSES, poseAt, solidFaces, type Pose } from "../src/lib/solid";

const FRONT: Pose = { yaw: 0, pitch: 0, open: 1, plate: 0 };
/** El dibujo centra el logo de 64 x 64 en este punto. */
const CENTER = { x: 34, y: 33 };

function points(d: string): string[] {
  return d
    .slice(1, -1)
    .split("L")
    .map((pair) => {
      const [x, y] = pair.split(" ").map(Number);
      return `${+(x + CENTER.x).toFixed(2)},${+(y + CENTER.y).toFixed(2)}`;
    });
}

test("de frente, las caras son las del SVG del logo", () => {
  const front = solidFaces(FRONT)
    .filter((face) => face.kind === "front")
    .map((face) => new Set(points(face.d)));
  const has = (...expected: string[]) =>
    front.some((face) => expected.every((point) => face.has(point)));

  assert.ok(has("8,16", "20,12", "40,12", "56,24", "56,36", "8,36"), "cabeza");
  assert.ok(has("8,16", "12,8", "20,12"), "oreja");
  assert.ok(has("8,48", "52,48", "60,56", "8,56"), "base");
});

test("de frente y abierto, el ojo es el trapecio del logo", () => {
  const eye = solidFaces(FRONT).find((face) => face.kind === "eye");
  assert.deepEqual(points(eye!.d), ["32,20", "44,20", "40,28", "32,28"]);
});

test("el ojo cerrado se dibuja como una ranura", () => {
  const kinds = solidFaces({ ...FRONT, open: 0 }).map((face) => face.kind);
  assert.ok(kinds.includes("slit"));
  assert.ok(!kinds.includes("eye"));
});

test("sin placa no se dibuja la garantia", () => {
  const kinds = solidFaces({ ...FRONT, plate: null }).map((face) => face.kind);
  assert.ok(!kinds.some((kind) => kind.startsWith("p")));
});

test("la posicion depende solo del avance y no se sale de los extremos", () => {
  assert.deepEqual(poseAt(0), POSES[0]);
  assert.deepEqual(poseAt(3), POSES[3]);
  assert.deepEqual(poseAt(-2), POSES[0]);
  assert.deepEqual(poseAt(9), POSES[3]);
  assert.deepEqual(poseAt(2), POSES[2]);
});

test("ninguna posicion produce coordenadas invalidas", () => {
  for (let i = 0; i <= 30; i += 1) {
    for (const face of [...solidFaces(poseAt(i / 10)), ...solidFaces(HERO_POSE)]) {
      assert.match(face.d, /^M-?[\d.]+ -?[\d.]+(L-?[\d.]+ -?[\d.]+)+Z$/);
    }
  }
});
