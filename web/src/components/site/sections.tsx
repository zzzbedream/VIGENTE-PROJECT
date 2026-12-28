/**
 * Los siete bloques de la portada. Se arman en el servidor; lo unico que corre
 * en el navegador es la escultura, el simulador y el formulario.
 */

import type { LandingCopy } from "@/content/landing";
import { CONTACT_EMAIL } from "@/content/landing/links";
import type { Lang } from "@/lib/langs";
import { POSES } from "@/lib/solid";
import { ContactForm } from "./ContactForm";
import { HeroSolid } from "./HeroSolid";
import { ArrowDown } from "./icons";
import { MomentsStage } from "./MomentsStage";
import { ProofLinks } from "./ProofLinks";
import { Simulator } from "./Simulator";
import { StillSolid } from "./StillSolid";

export function Hero({ copy, cta }: { copy: LandingCopy["hero"]; cta: string }) {
  return (
    <section className="hero">
      <div className="wrap split">
        <div>
          <p className="status">{copy.status}</p>
          <h1>{copy.title}</h1>
          <p className="lead">{copy.lead}</p>
          <p className="audience">{copy.audience}</p>
          <p className="actions">
            <a className="button" href="#contact" data-event="cta" data-detail="hero">
              {cta}
            </a>
            <a className="link" href="#evidence">
              {copy.evidence}
              <ArrowDown />
            </a>
          </p>
        </div>
        <HeroSolid />
      </div>
    </section>
  );
}

export function WhenItHelps({ copy }: { copy: LandingCopy["when"] }) {
  return (
    <section className="when">
      <div className="wrap split">
        <div>
          <h2>{copy.title}</h2>
          <p>{copy.body}</p>
        </div>
        <dl className="figures">
          {copy.figures.map(({ value, label }) => (
            <div key={value}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="scale" aria-hidden="true">
        <i />
      </div>
      <div className="wrap scale-note">
        <p>{copy.scale}</p>
        <ProofLinks links={[copy.source]} />
      </div>
    </section>
  );
}

export function Moments({ copy }: { copy: LandingCopy["moments"] }) {
  return (
    <section>
      <div className="wrap">
        <div className="intro">
          <h2>{copy.title}</h2>
          <p>{copy.intro}</p>
        </div>
        <MomentsStage>
          <ol className="steps">
            {copy.steps.map(({ title, body, links }, i) => (
              <li key={title} data-step>
                <StillSolid pose={POSES[i]} />
                <div>
                  <h3 data-number={i + 1}>{title}</h3>
                  <p>{body}</p>
                  <ProofLinks links={links} />
                </div>
              </li>
            ))}
          </ol>
        </MomentsStage>
        <p className="note">{copy.note}</p>
      </div>
    </section>
  );
}

export function Limit({ copy, lang }: { copy: LandingCopy["limit"]; lang: Lang }) {
  return (
    <section>
      <div className="wrap">
        <div className="intro">
          <h2>{copy.title}</h2>
          <p>{copy.body}</p>
        </div>
        <Simulator copy={copy} lang={lang} />
        <div className="after">
          <div>
            <p>{copy.falls}</p>
            <ProofLinks links={[copy.proof]} />
          </div>
          <details>
            <summary>{copy.liquidation.q}</summary>
            <p>{copy.liquidation.a}</p>
          </details>
        </div>
      </div>
    </section>
  );
}

export function Evidence({ copy }: { copy: LandingCopy["evidence"] }) {
  return (
    <section id="evidence">
      <div className="wrap">
        <h2>{copy.title}</h2>
        <div className="ledger">
          <div>
            <h3>{copy.doneTitle}</h3>
            <ul>
              {copy.done.map(({ title, body, links }) => (
                <li key={title}>
                  <p>
                    <b>{title}</b> {body}
                  </p>
                  <ProofLinks links={links} />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{copy.missingTitle}</h3>
            <ul>
              {copy.missing.map((item) => (
                <li key={item}>
                  <p>{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Pilot({ copy }: { copy: LandingCopy["pilot"] }) {
  return (
    <section>
      <div className="wrap">
        <h2>{copy.title}</h2>
        <div className="sides">
          {copy.sides.map(({ title, body }) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
        <h3 className="steps-title">{copy.stepsTitle}</h3>
        <ol className="pilot">
          {copy.steps.map(({ title, body }, i) => (
            <li key={title}>
              <b data-number={i + 1}>{title}</b>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Contact({ copy, cta, lang }: { copy: LandingCopy["contact"]; cta: string; lang: Lang }) {
  return (
    <section id="contact">
      <div className="wrap contact">
        <div className="ask">
          <h2>{copy.title}</h2>
          <p>{copy.body}</p>
        </div>
        <div className="answer">
          <ContactForm copy={copy.form} submit={cta} lang={lang} />
          <noscript>
            <style>{".form{display:none!important}"}</style>
            <a className="button" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </noscript>
        </div>
        <div className="who">
          <h3>{copy.who.title}</h3>
          <p>{copy.who.body}</p>
          <div className="faq">
            {copy.faq.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
