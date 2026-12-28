import { notFound } from "next/navigation";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import {
  Contact,
  Evidence,
  Hero,
  Limit,
  Moments,
  Pilot,
  WhenItHelps,
} from "@/components/site/sections";
import { Track } from "@/components/site/Track";
import { landing } from "@/content/landing";
import { isLang } from "@/lib/langs";

export default async function LandingPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const copy = landing[lang];

  return (
    <>
      <a className="skip" href="#content">
        {copy.a11y.skip}
      </a>
      <Header copy={copy} lang={lang} />
      <main id="content">
        <Hero copy={copy.hero} cta={copy.cta.full} />
        <WhenItHelps copy={copy.when} />
        <Moments copy={copy.moments} />
        <Limit copy={copy.limit} lang={lang} />
        <Evidence copy={copy.evidence} />
        <Pilot copy={copy.pilot} />
        <Contact copy={copy.contact} cta={copy.cta.full} lang={lang} />
      </main>
      <Footer copy={copy.footer} />
      <span id="new-tab" hidden>
        {copy.a11y.newTab}
      </span>
      <Track />
    </>
  );
}
