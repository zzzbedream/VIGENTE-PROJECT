import type { ProofLink } from "@/content/landing";
import { PROOFS } from "@/content/landing/links";
import { ArrowOut } from "./icons";

/** Enlaces a la prueba publica de lo que dice el texto de al lado. */
export function ProofLinks({ links }: { links: ProofLink[] }) {
  if (links.length === 0) return null;
  return (
    <p className="links">
      {links.map(({ label, proof }) => (
        <a
          key={proof}
          className="link"
          href={PROOFS[proof]}
          target="_blank"
          rel="noopener noreferrer"
          aria-describedby="new-tab"
          data-event="proof"
          data-detail={proof}
        >
          {label}
          <ArrowOut />
        </a>
      ))}
    </p>
  );
}
