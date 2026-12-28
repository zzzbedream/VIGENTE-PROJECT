/** Cuenta visitas y clics. Sin cookies y sin datos de la persona. */
export function track(event: string, detail?: string): void {
  const lang = document.documentElement.lang.slice(0, 2);
  navigator.sendBeacon?.("/api/event", JSON.stringify({ event, detail, lang }));
}
