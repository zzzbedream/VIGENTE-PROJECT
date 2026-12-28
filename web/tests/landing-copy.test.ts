/**
 * Los textos de la portada: las mismas piezas en los tres idiomas, dentro del
 * largo acordado y sin afirmaciones que el contrato desmiente.
 */

import { test } from "node:test";
import assert from "node:assert/strict";
import { LANGS, landing, type Lang } from "../src/content/landing";
import { PROOFS } from "../src/content/landing/links";
import { BRAND } from "../src/lib/brand";

const MAX_WORDS = 900;

function leaves(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((item, i) => leaves(item, `${path}[${i}]`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) => leaves(item, `${path}.${key}`));
  }
  return [];
}

/** Lo que se lee en la pagina: fuera quedan los metadatos, los identificadores y los avisos. */
function visibleWords(lang: Lang): number {
  return leaves(landing[lang])
    .filter(([path]) => !/^\.(meta|a11y)|\.(errors|failed|sent|sending)|\.proof$/.test(path))
    .map(([, text]) => text.trim().split(/\s+/).length)
    .reduce((sum, n) => sum + n, 0);
}

test("el espanol va primero", () => {
  assert.deepEqual([...LANGS], ["es", "en", "pt"]);
});

test("los tres idiomas tienen exactamente las mismas piezas", () => {
  const paths = (lang: Lang) => leaves(landing[lang]).map(([path]) => path);
  assert.deepEqual(paths("en"), paths("es"));
  assert.deepEqual(paths("pt"), paths("es"));
});

test("ningun texto quedo vacio ni sin traducir", () => {
  const shared = /^(Vigente Protocol|GitHub|X|USDC|\d.*|60 ?%|75 ?%|85 ?%)$/;
  const es = new Map(leaves(landing.es));
  for (const lang of ["en", "pt"] as const) {
    for (const [path, text] of leaves(landing[lang])) {
      assert.ok(text.trim().length > 0, `${lang}${path} vacio`);
      if (text.split(/\s+/).length > 3) {
        assert.ok(shared.test(text) || text !== es.get(path), `${lang}${path} igual al espanol`);
      }
    }
  }
});

test("la marca va con el nombre completo cuando aparece sola", () => {
  for (const lang of LANGS) {
    assert.ok(landing[lang].meta.title.startsWith(`${BRAND} · `), `${lang}: titulo`);
    assert.ok(landing[lang].a11y.home.startsWith(`${BRAND}, `), `${lang}: enlace al inicio`);
    const alone = leaves(landing[lang]).filter(([, text]) => text.trim() === "Vigente");
    assert.deepEqual(alone, [], `${lang}: nombre corto suelto`);
  }
});

for (const lang of LANGS) {
  test(`${lang}: menos de ${MAX_WORDS} palabras`, () => {
    const words = visibleWords(lang);
    assert.ok(words <= MAX_WORDS, `${words} palabras`);
  });

  test(`${lang}: nada que hoy no sea cierto`, () => {
    const text = leaves(landing[lang]).map(([, value]) => value).join("\n");
    const banned =
      /partner|socio|parceir|subasta|auction|leil[aã]o|rendimiento|rendimento|yield|historial de (re)?pago|repayment history|hist[oó]rico de pagamento/i;
    assert.equal(text.match(banned)?.[0], undefined);
  });

  test(`${lang}: dice lo que falta`, () => {
    assert.equal(landing[lang].evidence.missing.length, 5);
    assert.equal(landing[lang].contact.faq.length, 4);
  });
}

test("cada prueba enlazada existe y es de la red de pruebas o publica", () => {
  for (const url of Object.values(PROOFS)) {
    assert.match(
      url,
      /^https:\/\/(stellar\.expert\/explorer\/testnet\/|github\.com\/zzzbedream\/VIGENTE-PROJECT|redstone\.finance\/)/,
    );
  }
});
