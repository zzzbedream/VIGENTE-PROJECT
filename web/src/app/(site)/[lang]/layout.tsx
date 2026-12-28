import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { landing } from "@/content/landing";
import { HTML_LANG, isLang, LANGS, type Lang } from "@/lib/langs";
import { PAPER, THEME_SCRIPT } from "@/lib/theme";
import "../site.css";

const bricolage = localFont({
  src: "../../../fonts/bricolage-grotesque.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://vigenteprotocol.tech";
const OG_LOCALE: Record<Lang, string> = { es: "es_LA", en: "en_US", pt: "pt_BR" };

interface Props {
  params: Promise<{ lang: string }>;
}

/** Solo existen /es, /en y /pt; lo demas es 404. La raiz lleva a /es (next.config.ts). */
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: PAPER.light },
    { media: "(prefers-color-scheme: dark)", color: PAPER.dark },
  ],
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { title, description } = landing[lang].meta;
  const image = { url: `/og-${lang}.png`, width: 1200, height: 630, alt: title };

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: `/${lang}`,
      languages: {
        ...Object.fromEntries(LANGS.map((option) => [HTML_LANG[option], `/${option}`])),
        "x-default": "/es",
      },
    },
    openGraph: {
      type: "website",
      siteName: "Vigente",
      title,
      description,
      url: `/${lang}`,
      locale: OG_LOCALE[lang],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      site: "@vigenteprotocol",
      title,
      description,
      images: [image],
    },
  };
}

export default async function SiteLayout({ params, children }: Props & { children: ReactNode }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <html lang={HTML_LANG[lang]} className={bricolage.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
