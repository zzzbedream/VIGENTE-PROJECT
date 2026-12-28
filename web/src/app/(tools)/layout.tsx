import type { Metadata, Viewport } from "next";
import "./globals.css";
import { WalletKitProvider } from "@/contexts/WalletKitContext";
import { bricolage } from "@/fonts";
import { BRAND } from "@/lib/brand";

export const viewport: Viewport = {
  themeColor: "#050505",
};

/**
 * Herramientas de la red de pruebas (/v3, /passport) y una pagina archivada
 * (/onepager). Siguen en su direccion para no romper enlaces ya enviados, pero
 * los buscadores solo deben mostrar la portada, que vive en (site)/[lang].
 */
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://vigenteprotocol.tech"),
  title: {
    default: `${BRAND} · Testnet tools`,
    template: `%s · ${BRAND}`,
  },
  description: `Testnet tools for ${BRAND}, a credit engine on Stellar. No external audit yet.`,
  robots: { index: false, follow: false },
  openGraph: { images: ["/og-en.png"] },
};

export default function ToolsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={bricolage.variable}>
      <body className="antialiased">
        <WalletKitProvider>
          {children}
        </WalletKitProvider>
      </body>
    </html>
  );
}
