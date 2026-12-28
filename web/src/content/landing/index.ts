import type { Lang } from "@/lib/langs";
import { en } from "./en";
import { es } from "./es";
import { pt } from "./pt";
import type { LandingCopy } from "./types";

const NBSP = "\u00a0";
const WORD_JOINER = "\u2060";

/** Une cada numero con su unidad, para que "6,4 %" o "20-minute" no se corten en dos lineas. */
const tieNumbers = (text: string): string =>
  text
    .replace(/(\d) (?=%|XLM|USDC|CETES|M\b|B\b|bi\b)/g, `$1${NBSP}`)
    .replace(/(US\$|\ba|\bto|\bpara) (?=\d)/g, `$1${NBSP}`)
    .replace(/(\d) (?=(?:a|to|para)\u00a0\d)/g, `$1${NBSP}`)
    .replace(/(\d-)(?=[a-z])/g, `$1${WORD_JOINER}`);

function tieAll<T>(value: T): T {
  if (typeof value === "string") return tieNumbers(value) as T;
  if (Array.isArray(value)) return value.map(tieAll) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, tieAll(item)])) as T;
  }
  return value;
}

export const landing: Record<Lang, LandingCopy> = { es: tieAll(es), en: tieAll(en), pt: tieAll(pt) };

export { LANGS, type Lang } from "@/lib/langs";
export type { LandingCopy, ProofLink } from "./types";
