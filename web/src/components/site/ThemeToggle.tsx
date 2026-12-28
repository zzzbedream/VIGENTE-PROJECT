"use client";

import { THEME_KEY } from "@/lib/theme";
import { HalfCircle } from "./icons";

function toggleTheme() {
  const root = document.documentElement;
  const isDark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = isDark ? "light" : "dark";

  const paper = getComputedStyle(document.body).backgroundColor;
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute("content", paper));

  try {
    localStorage.setItem(THEME_KEY, root.dataset.theme);
  } catch {
    // Sin almacenamiento (modo privado): el cambio dura lo que dura la visita.
  }
}

export function ThemeToggle({ label }: { label: string }) {
  return (
    <button type="button" className="theme" onClick={toggleTheme} aria-label={label} title={label}>
      <HalfCircle />
    </button>
  );
}
