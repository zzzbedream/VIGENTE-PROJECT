import { VigenteLogo } from "@/components/VigenteLogo";
import type { LandingCopy } from "@/content/landing";
import { CONTACT_EMAIL, PROOFS, X_URL } from "@/content/landing/links";
import { BRAND } from "@/lib/brand";

export function Footer({ copy }: { copy: LandingCopy["footer"] }) {
  const links = [
    { label: "GitHub", href: PROOFS.repo },
    { label: copy.contract, href: PROOFS.contract },
    { label: "X", href: X_URL },
  ];
  return (
    <footer className="foot">
      <div className="wrap">
        <p className="brand">
          <VigenteLogo />
          <span>{BRAND}</span>
        </p>
        <ul>
          {links.map(({ label, href }) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noopener noreferrer" aria-describedby="new-tab">
                {label}
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </li>
        </ul>
        <p>{copy.disclaimer}</p>
        <p>{copy.privacy}</p>
      </div>
    </footer>
  );
}
