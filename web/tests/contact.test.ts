/**
 * El formulario de contacto.
 *
 * La lista de espera anterior trataba el campo `company` como senal de robot:
 * respondia "ok" y no guardaba nada. Aqui la empresa es un dato obligatorio y
 * estas pruebas impiden que la trampa vuelva.
 */

import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { handleContact, handleEvent, handlePing } from "../src/lib/contact";
import { parseContact, type ContactRequest } from "../src/lib/contact-parse";
import { __testing, guardApiRequest } from "../src/lib/api-guard";

const VALID = {
  name: " Ana Torres ",
  company: "Billetera Sur",
  email: "Ana@Ejemplo.com ",
  assets: "CETES digitales",
  lang: "es",
};

function post(body: unknown, path = "/api/contact"): Request {
  return new Request(`https://vigenteprotocol.tech${path}`, {
    method: "POST",
    headers: { origin: "https://vigenteprotocol.tech", host: "vigenteprotocol.tech" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

beforeEach(() => __testing.resetBuckets());

test("una solicitud valida se guarda limpia, con la empresa", async () => {
  const saved: ContactRequest[] = [];
  const response = await handleContact(post(VALID), async (value) => void saved.push(value));

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.deepEqual(saved, [
    {
      name: "Ana Torres",
      company: "Billetera Sur",
      email: "ana@ejemplo.com",
      assets: "CETES digitales",
      lang: "es",
    },
  ]);
});

test("si no se pudo guardar, la respuesta no dice que salio bien", async () => {
  const response = await handleContact(post(VALID), async () => {
    throw new Error("base de datos apagada");
  });

  assert.equal(response.status, 502);
  const body = (await response.json()) as Record<string, unknown>;
  assert.equal(body.ok, undefined);
  assert.ok(!JSON.stringify(body).includes("base de datos"), "no filtra el detalle");
});

test("dice que campo falta y no guarda nada", async () => {
  let calls = 0;
  const response = await handleContact(post({ ...VALID, company: "  ", email: "ana@" }), async () => {
    calls += 1;
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), { error: "invalid", fields: ["company", "email"] });
  assert.equal(calls, 0);
});

test("los activos son opcionales y el idioma desconocido cae en espanol", () => {
  const parsed = parseContact({ ...VALID, assets: "", lang: "fr" });
  assert.equal(parsed.kind, "ok");
  assert.ok(parsed.kind === "ok" && parsed.value.assets === null && parsed.value.lang === "es");
});

test("los textos larguisimos se recortan", () => {
  const parsed = parseContact({ ...VALID, name: "a".repeat(5_000), assets: "b".repeat(50_000) });
  assert.ok(parsed.kind === "ok" && parsed.value.name.length === 120);
  assert.ok(parsed.kind === "ok" && parsed.value.assets?.length === 1_000);
});

test("el campo oculto detecta robots sin guardar", async () => {
  let calls = 0;
  const response = await handleContact(post({ ...VALID, website: "http://spam" }), async () => {
    calls += 1;
  });
  assert.equal(response.status, 200);
  assert.equal(calls, 0);
});

test("un cuerpo que no es JSON se rechaza", async () => {
  const response = await handleContact(post("{"), async () => {});
  assert.equal(response.status, 400);
});

test("las visitas no gastan el cupo del formulario", async () => {
  for (let i = 0; i < 20; i += 1) {
    const response = await handleEvent(post({ event: "visit", lang: "es" }, "/api/event"), async () => {});
    assert.equal(response.status, 204);
  }
  const response = await handleContact(post(VALID), async () => {});
  assert.equal(response.status, 200);
});

test("solo se cuentan los eventos conocidos, y nunca con datos de la persona", async () => {
  const saved: unknown[] = [];
  const save = async (value: unknown) => void saved.push(value);

  assert.equal((await handleEvent(post({ event: "otro", lang: "es" }), save)).status, 400);
  assert.equal(
    (await handleEvent(post({ event: "proof", detail: "deposit", lang: "pt", email: "x@y.z" }), save)).status,
    204,
  );
  assert.deepEqual(saved, [{ event: "proof", detail: "deposit", lang: "pt" }]);
});

const ping = () => new Request("https://vigenteprotocol.tech/api/ping");

test("la revision contesta bien solo si la base contesto", async () => {
  let reads = 0;
  const response = await handlePing(ping(), async () => void reads++);

  assert.equal(response.status, 204);
  assert.equal(reads, 1);
});

test("si la base no contesta, la revision falla y no cuenta por que", async () => {
  const response = await handlePing(ping(), async () => {
    throw new Error("proyecto en pausa");
  });

  assert.equal(response.status, 503);
  assert.ok(!(await response.text()).includes("pausa"), "no filtra el detalle");
});

test("la revision tiene un limite: no sirve para cansar la base", async () => {
  for (let i = 0; i < 10; i++) {
    assert.equal((await handlePing(ping(), async () => {})).status, 204);
  }
  assert.equal((await handlePing(ping(), async () => {})).status, 429);
});

test("cada ruta lleva su propia cuenta de pedidos", () => {
  assert.equal(guardApiRequest(post({}), { limit: 1, scope: "a" }), null);
  assert.equal(guardApiRequest(post({}), { limit: 1, scope: "a" })?.status, 429);
  assert.equal(guardApiRequest(post({}), { limit: 1, scope: "b" }), null);
});
