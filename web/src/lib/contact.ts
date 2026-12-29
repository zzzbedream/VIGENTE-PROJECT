/**
 * Formulario de contacto y conteo de visitas de la portada.
 *
 * Quien guarda entra como parametro: las rutas pasan Supabase y las pruebas
 * pasan una funcion. Si guardar falla, la respuesta es un error, nunca un "ok".
 */

import { NextResponse } from "next/server";
import { genericErrorResponse, guardApiRequest } from "@/lib/api-guard";
import { cleanText, isRecord, parseContact, type ContactRequest } from "@/lib/contact-parse";
import { isLang, type Lang } from "@/lib/langs";

async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    return undefined;
  }
}

export async function handleContact(
  request: Request,
  save: (value: ContactRequest) => Promise<void>,
): Promise<NextResponse> {
  const blocked = guardApiRequest(request, { limit: 5, scope: "contact" });
  if (blocked) return blocked;

  const body = await readJson(request);
  if (body === undefined) return NextResponse.json({ error: "invalid JSON body" }, { status: 400 });

  const parsed = parseContact(body);
  if (parsed.kind === "bot") return NextResponse.json({ ok: true });
  if (parsed.kind === "invalid") {
    return NextResponse.json({ error: "invalid", fields: parsed.fields }, { status: 400 });
  }

  try {
    await save(parsed.value);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return genericErrorResponse("contact", err, 502);
  }
}

/** Dice si la base contesta. Nunca cuanto hay guardado ni por que fallo. */
export async function handlePing(
  request: Request,
  read: () => Promise<void>,
): Promise<NextResponse> {
  const blocked = guardApiRequest(request, { limit: 10, scope: "ping" });
  if (blocked) return blocked;

  try {
    await read();
    return new NextResponse(null, { status: 204 });
  } catch (err) {
    return genericErrorResponse("ping", err, 503);
  }
}

const EVENTS = ["visit", "cta", "proof", "simulator", "sent"] as const;
const DETAIL_RE = /^[\w-]{1,40}$/;

export interface SiteEvent {
  event: (typeof EVENTS)[number];
  detail: string | null;
  lang: Lang;
}

/** Solo el nombre del evento y el idioma: ni direccion IP, ni navegador, ni correo. */
export async function handleEvent(
  request: Request,
  save: (value: SiteEvent) => Promise<void>,
): Promise<NextResponse> {
  const blocked = guardApiRequest(request, { limit: 60, scope: "event" });
  if (blocked) return blocked;

  const body = await readJson(request);
  const input = isRecord(body) ? body : {};
  const event = EVENTS.find((name) => name === input.event);
  if (!event || !isLang(input.lang)) {
    return NextResponse.json({ error: "invalid event" }, { status: 400 });
  }

  const detail = cleanText(input.detail, 80);
  try {
    await save({ event, detail: DETAIL_RE.test(detail) ? detail : null, lang: input.lang });
    return new NextResponse(null, { status: 204 });
  } catch (err) {
    return genericErrorResponse("event", err, 502);
  }
}
