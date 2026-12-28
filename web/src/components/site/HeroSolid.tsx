"use client";

import { useEffect, useRef } from "react";
import { facesMarkup, HERO_POSE, HERO_VIEWBOX } from "@/lib/solid";
import { createPainter } from "@/lib/solid-painter";

const MARKUP = facesMarkup(HERO_POSE);
const YAW_RANGE = 0.28;
const PITCH_RANGE = -0.14;
const EASING = 0.14;
const SETTLED = 0.0006;

/** La escultura de la portada: con mouse, se inclina unos grados hacia el puntero. */
export function HeroSolid() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    const area = svg?.closest("section");
    if (!svg || !area || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const paint = createPainter(svg);
    let current = HERO_POSE;
    let target = HERO_POSE;
    let frame = 0;

    const step = () => {
      const yaw = current.yaw + (target.yaw - current.yaw) * EASING;
      const pitch = current.pitch + (target.pitch - current.pitch) * EASING;
      current = { ...current, yaw, pitch };
      paint(current);
      const gap = Math.max(Math.abs(target.yaw - yaw), Math.abs(target.pitch - pitch));
      frame = gap > SETTLED ? requestAnimationFrame(step) : 0;
    };
    const onMove = (event: PointerEvent) => {
      if (reduced.matches) return;
      target = {
        ...HERO_POSE,
        yaw: HERO_POSE.yaw + (event.clientX / window.innerWidth - 0.5) * YAW_RANGE,
        pitch: HERO_POSE.pitch + (event.clientY / window.innerHeight - 0.5) * PITCH_RANGE,
      };
      if (!frame) frame = requestAnimationFrame(step);
    };

    area.addEventListener("pointermove", onMove);
    return () => {
      area.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg
      ref={ref}
      viewBox={HERO_VIEWBOX}
      className="solid"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: MARKUP }}
    />
  );
}
