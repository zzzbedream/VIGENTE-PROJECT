import localFont from "next/font/local";

/** La letra del sitio, servida desde el repositorio: compilar no depende de bajar nada. */
export const bricolage = localFont({
  src: "./bricolage-grotesque.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font",
});
