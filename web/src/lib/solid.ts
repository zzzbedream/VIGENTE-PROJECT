/**
 * La escultura: el logo con profundidad, en proyeccion ortografica.
 *
 * De frente es el logo exacto (lo comprueba tests/solid.test.ts). En angulo se
 * ven la cabeza, dos orejas, dos patas y, entre ellas, una placa: la garantia.
 * Todo es geometria pura y sin dependencias; los colores los pone site.css, asi
 * que el modo oscuro no obliga a redibujar.
 */

type Point2 = readonly [number, number];
type Outline = readonly Point2[];
type Depth = (x: number) => number;

export type FaceKind =
  | "front"
  | "top"
  | "side"
  | "pfront"
  | "ptop"
  | "pside"
  | "shadow"
  | "eye"
  | "slit";

export interface Face {
  d: string;
  kind: FaceKind;
}

export interface Pose {
  /** Giro hacia los lados, en radianes. */
  yaw: number;
  /** Inclinacion hacia el que mira, en radianes. */
  pitch: number;
  /** Ojo: 0 cerrado, 1 abierto. */
  open: number;
  /** Placa: 0 adentro, 1 afuera; null si no hay garantia. */
  plate: number | null;
}

const CENTER_X = 34;
const CENTER_Y = 33;
const HALF_DEPTH = 14;
const FLOOR_Y = 56;
const PLATE_TRAVEL = 46;
const EYE_SLIT_BELOW = 0.12;

const HEAD: Outline = [[8, 16], [20, 12], [40, 12], [56, 24], [56, 36], [8, 36]];
const EAR: Outline = [[8, 16], [12, 8], [20, 12]];
const PLATE: Outline = [[12, 40.4], [53, 40.4], [53, 43.8], [12, 43.8]];
/** Curva de la punta de la base: Q60 48 60 56 en el SVG del logo. */
const pawTip = (t: number): Point2 => [
  (1 - t) * (1 - t) * 52 + 2 * (1 - t) * t * 60 + t * t * 60,
  (1 - t) * (1 - t) * 48 + 2 * (1 - t) * t * 48 + t * t * 56,
];
const PAW: Outline = [[8, 48], ...[0, 0.2, 0.4, 0.6, 0.8, 1].map(pawTip), [8, 56]];

/** Los tres ojos del logo: cerrado, a medias y abierto. */
const EYES: readonly Outline[] = [
  [[32, 25], [42, 25], [42, 27], [32, 27]],
  [[32, 23], [43, 23], [41, 27], [32, 27]],
  [[32, 20], [44, 20], [40, 28], [32, 28]],
];

const mix = (a: number, b: number, t: number): number => a + (b - a) * t;

/** La cabeza se angosta hacia el hocico. */
const headDepth: Depth = (x) => HALF_DEPTH - ((x - 8) / 48) * 5.5;

function eyeOutline(open: number): Outline {
  const i = open < 0.5 ? 0 : 1;
  const t = (open - i * 0.5) * 2;
  return EYES[i].map(([x, y], k) => [mix(x, EYES[i + 1][k][0], t), mix(y, EYES[i + 1][k][1], t)]);
}

function signedArea(points: Outline): number {
  return points.reduce((sum, a, i) => {
    const b = points[(i + 1) % points.length];
    return sum + a[0] * b[1] - b[0] * a[1];
  }, 0);
}

const toPath = (points: Outline): string =>
  `M${points.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L")}Z`;

/** Caras visibles de la escultura, de atras hacia adelante. */
export function solidFaces({ yaw, pitch, open, plate }: Pose): Face[] {
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);
  const project = (x: number, y: number, z: number): Point2 => [
    (x - CENTER_X) * cosY + z * sinY,
    (y - CENTER_Y) * cosP + (z * cosY - (x - CENTER_X) * sinY) * sinP,
  ];

  const prism = (outline: Outline, back: Depth, front: Depth, isPlate = false, shift = 0): Face[] => {
    const walls = outline.flatMap((a, i): Face[] => {
      const b = outline[(i + 1) % outline.length];
      const wall = [
        project(a[0] + shift, a[1], front(a[0])),
        project(a[0] + shift, a[1], back(a[0])),
        project(b[0] + shift, b[1], back(b[0])),
        project(b[0] + shift, b[1], front(b[0])),
      ];
      if (signedArea(wall) <= 0.01) return [];
      const rise = a[0] - b[0];
      const isTop = -rise / (Math.hypot(b[1] - a[1], rise) || 1) > 0.35;
      const kind: FaceKind = isTop ? (isPlate ? "ptop" : "top") : isPlate ? "pside" : "side";
      return [{ d: toPath(wall), kind }];
    });
    const face = outline.map(([x, y]) => project(x + shift, y, front(x)));
    return signedArea(face) > 0
      ? [...walls, { d: toPath(face), kind: isPlate ? "pfront" : "front" }]
      : walls;
  };

  const flat = (z: number): Depth => () => z;
  const H = HALF_DEPTH;
  const shadow: Face[] =
    pitch > 0.02
      ? [
          {
            d: toPath(
              ([[8, H], [60, H], [74, H - 10], [74, -H - 10], [22, -H - 10], [8, -H]] as const).map(
                ([x, z]) => project(x, FLOOR_Y, z),
              ),
            ),
            kind: "shadow",
          },
        ]
      : [];

  return [
    ...shadow,
    ...prism(PAW, flat(-H), flat(-4)),
    ...prism(PAW, flat(4), flat(H)),
    ...(plate === null ? [] : prism(PLATE, flat(-9), flat(9), true, plate * PLATE_TRAVEL)),
    ...prism(HEAD, (x) => -headDepth(x), headDepth),
    ...prism(EAR, (x) => -headDepth(x), (x) => -headDepth(x) + 8),
    ...prism(EAR, (x) => headDepth(x) - 8, headDepth),
    {
      d: toPath(eyeOutline(open).map(([x, y]) => project(x, y, headDepth(x)))),
      kind: open < EYE_SLIT_BELOW ? "slit" : "eye",
    },
  ];
}

/** Deposito, lectura, prestamo activo (de frente: el logo) y pago. */
export const POSES: readonly Pose[] = [
  { yaw: -0.62, pitch: 0.36, open: 0, plate: 1 },
  { yaw: -0.34, pitch: 0.26, open: 0.5, plate: 0 },
  { yaw: 0, pitch: 0, open: 1, plate: 0 },
  { yaw: 0.42, pitch: 0.3, open: 0, plate: 1 },
];

export const HERO_POSE: Pose = { yaw: -0.55, pitch: 0.36, open: 1, plate: 0 };

/** Encuadres: la portada deja que la escultura se salga; los pasos la contienen. */
export const HERO_VIEWBOX = "-32 -34 82 68";
export const STEP_VIEWBOX = "-46 -36 116 76";

/** Posicion intermedia entre los cuatro momentos; `progress` va de 0 a 3. */
export function poseAt(progress: number): Pose {
  const clamped = Math.min(POSES.length - 1, Math.max(0, progress));
  const i = Math.min(POSES.length - 2, Math.floor(clamped));
  const t = clamped - i;
  const eased = t * t * (3 - 2 * t);
  const [a, b] = [POSES[i], POSES[i + 1]];
  return {
    yaw: mix(a.yaw, b.yaw, eased),
    pitch: mix(a.pitch, b.pitch, eased),
    open: mix(a.open, b.open, eased),
    plate: a.plate === null || b.plate === null ? null : mix(a.plate, b.plate, eased),
  };
}

/** Las caras como marcado SVG, para el servidor y para el primer cuadro. */
export const facesMarkup = (pose: Pose): string =>
  solidFaces(pose)
    .map(({ d, kind }) => `<path class="${kind}" d="${d}"/>`)
    .join("");
