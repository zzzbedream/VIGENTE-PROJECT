import type { ProofId } from "./links";

export interface ProofLink {
  label: string;
  proof: ProofId;
}

interface Titled {
  title: string;
  body: string;
}

/** Los textos de la portada. Cada idioma llena la misma forma. */
export interface LandingCopy {
  meta: { title: string; description: string };
  a11y: { skip: string; languages: string; theme: string; home: string; newTab: string };
  cta: { full: string; short: string };
  hero: { status: string; title: string; lead: string; audience: string; evidence: string };
  when: Titled & {
    figures: { value: string; label: string }[];
    scale: string;
    source: ProofLink;
  };
  moments: { title: string; intro: string; steps: (Titled & { links: ProofLink[] })[]; note: string };
  limit: Titled & {
    example: string;
    score: string;
    tiers: { range: string; limit: string }[];
    active: string;
    loan: string;
    of: string;
    drop: string;
    health: string;
    limitMark: string;
    states: { none: string; healthy: string; near: string; liquidatable: string };
    falls: string;
    liquidation: { q: string; a: string };
    proof: ProofLink;
  };
  evidence: {
    title: string;
    doneTitle: string;
    done: (Titled & { links: ProofLink[] })[];
    missingTitle: string;
    missing: string[];
  };
  pilot: {
    title: string;
    sides: Titled[];
    stepsTitle: string;
    steps: Titled[];
  };
  contact: Titled & {
    who: Titled;
    faq: { q: string; a: string }[];
    form: {
      name: string;
      company: string;
      email: string;
      assets: string;
      assetsHint: string;
      privacy: string;
      sending: string;
      sent: string;
      failed: string;
      errors: { name: string; company: string; email: string };
    };
  };
  footer: { contract: string; privacy: string; disclaimer: string };
}
