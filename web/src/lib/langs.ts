/** Idiomas del sitio. El primero es el que abre: espanol. */
export const LANGS = ["es", "en", "pt"] as const;

export type Lang = (typeof LANGS)[number];

/** Para `lang` y `hreflang`. */
export const HTML_LANG: Record<Lang, string> = { es: "es", en: "en", pt: "pt-BR" };

/** Para los numeros. `es-CL` separa los miles con punto, como los textos. */
export const NUMBER_LOCALE: Record<Lang, string> = { es: "es-CL", en: "en-US", pt: "pt-BR" };

export const isLang = (value: unknown): value is Lang =>
  typeof value === "string" && (LANGS as readonly string[]).includes(value);
