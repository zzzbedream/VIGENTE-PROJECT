import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Readex_Pro } from "next/font/google";
import "./globals.css";
import { WalletKitProvider } from "@/contexts/WalletKitContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const readexPro = Readex_Pro({
  variable: "--font-readex-pro",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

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
    default: "Vigente · Testnet tools",
    template: "%s · Vigente",
  },
  description: "Testnet tools for Vigente, a credit engine on Stellar. No external audit yet.",
  robots: { index: false, follow: false },
  openGraph: { images: ["/og-en.png"] },
};

export default function ToolsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${readexPro.variable} antialiased`}
      >
        <WalletKitProvider>
          {children}
        </WalletKitProvider>
      </body>
    </html>
  );
}
