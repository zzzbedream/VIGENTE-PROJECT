/** Revision de los datos del formulario. La usan el navegador y el servidor. */

import { isLang, type Lang } from "@/lib/langs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const FIELD_LIMITS = { name: 120, company: 160, email: 254, assets: 1_000 } as const;

export type ContactField = "name" | "company" | "email";

export interface ContactRequest {
  name: string;
  company: string;
  email: string;
  assets: string | null;
  lang: Lang;
}

export type ParsedContact =
  | { kind: "ok"; value: ContactRequest }
  | { kind: "invalid"; fields: ContactField[] }
  | { kind: "bot" };

export function cleanText(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** `website` es el campo oculto: una persona no lo ve, un robot lo llena. */
export function parseContact(body: unknown): ParsedContact {
  const input = isRecord(body) ? body : {};
  if (cleanText(input.website, 200)) return { kind: "bot" };

  const name = cleanText(input.name, FIELD_LIMITS.name);
  const company = cleanText(input.company, FIELD_LIMITS.company);
  const email = cleanText(input.email, FIELD_LIMITS.email).toLowerCase();
  const fields: ContactField[] = [
    ...(name ? [] : (["name"] as const)),
    ...(company ? [] : (["company"] as const)),
    ...(EMAIL_RE.test(email) ? [] : (["email"] as const)),
  ];
  if (fields.length > 0) return { kind: "invalid", fields };

  return {
    kind: "ok",
    value: {
      name,
      company,
      email,
      assets: cleanText(input.assets, FIELD_LIMITS.assets) || null,
      lang: isLang(input.lang) ? input.lang : "es",
    },
  };
}
