import type { Metadata } from "next";
import type { ReactNode } from "react";

// Archived page (see page.tsx): it stays reachable so links already sent still
// resolve, but search engines should not list it above the current landing.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function OnePagerLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
