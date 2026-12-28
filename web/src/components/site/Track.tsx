"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/** Una visita por carga y un evento por cada clic marcado con `data-event`. */
export function Track() {
  useEffect(() => {
    const campaign = new URLSearchParams(window.location.search).get("utm_source");
    track("visit", campaign ?? undefined);

    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const marked = event.target.closest<HTMLElement>("[data-event]");
      if (marked?.dataset.event) track(marked.dataset.event, marked.dataset.detail);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
