"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { facesMarkup, poseAt, POSES, STEP_VIEWBOX } from "@/lib/solid";
import { createPainter } from "@/lib/solid-painter";

const MARKUP = facesMarkup(POSES[0]);
/** Parte de cada tramo en que la escultura se queda quieta, para poder leer. */
const REST = 0.15;

/** Avance de 0 a n-1 segun que paso esta frente a la linea de lectura. */
function progressAt(line: number, anchors: number[]): number {
  if (line <= anchors[0]) return 0;
  const next = anchors.findIndex((anchor) => line < anchor);
  if (next === -1) return anchors.length - 1;
  const t = (line - anchors[next - 1]) / (anchors[next] - anchors[next - 1]);
  return next - 1 + Math.min(1, Math.max(0, (t - REST) / (1 - 2 * REST)));
}

/**
 * Los cuatro momentos: la escultura queda fija y el scroll la gira. Su posicion
 * depende solo del scroll. Sin JavaScript, o con movimiento reducido, cada paso
 * muestra su propio dibujo quieto y esta pieza no aparece.
 */
export function MomentsStage({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const svg = svgRef.current;
    if (!root || !stage || !svg) return;

    const steps = [...root.querySelectorAll<HTMLElement>("[data-step]")];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia("(min-width: 761px)");
    const paint = createPainter(svg);
    let frame = 0;

    const draw = () => {
      frame = 0;
      const boxes = steps.map((step) => step.getBoundingClientRect());
      const progress = wide.matches
        ? progressAt(window.innerHeight / 2, boxes.map((box) => box.top + box.height / 2))
        : progressAt(stage.getBoundingClientRect().bottom, boxes.map((box) => box.top));
      paint(poseAt(progress));
      steps.forEach((step, i) => step.toggleAttribute("data-active", i === Math.round(progress)));
    };
    const schedule = () => {
      if (!frame && !reduced.matches) frame = requestAnimationFrame(draw);
    };
    const applyMode = () => {
      root.toggleAttribute("data-live", !reduced.matches);
      schedule();
    };

    applyMode();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", applyMode);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", applyMode);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={rootRef} className="moments">
      <div ref={stageRef} className="stage">
        <svg
          ref={svgRef}
          viewBox={STEP_VIEWBOX}
          className="solid"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: MARKUP }}
        />
      </div>
      {children}
    </div>
  );
}
