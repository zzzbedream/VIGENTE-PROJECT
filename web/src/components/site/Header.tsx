import { VigenteLogo } from "@/components/VigenteLogo";
import type { LandingCopy } from "@/content/landing";
import { BRAND } from "@/lib/brand";
import { HTML_LANG, LANGS, type Lang } from "@/lib/langs";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ copy, lang }: { copy: LandingCopy; lang: Lang }) {
  return (
    <header className="top">
      <div className="wrap">
        <a className="brand" href={`/${lang}`} aria-label={copy.a11y.home}>
          <VigenteLogo />
          <span>{BRAND}</span>
        </a>
        <nav className="langs" aria-label={copy.a11y.languages}>
          {LANGS.map((option) => (
            <a
              key={option}
              href={`/${option}`}
              lang={HTML_LANG[option]}
              hrefLang={HTML_LANG[option]}
              aria-current={option === lang ? "page" : undefined}
            >
              {option.toUpperCase()}
            </a>
          ))}
        </nav>
        <ThemeToggle label={copy.a11y.theme} />
        <a className="button" href="#contact" data-event="cta" data-detail="header">
          <span className="full">{copy.cta.full}</span>
          <span className="short">{copy.cta.short}</span>
        </a>
      </div>
    </header>
  );
}
