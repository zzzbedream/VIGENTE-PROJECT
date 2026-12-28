import { solidFaces, type Pose } from "@/lib/solid";

const SVG_NS = "http://www.w3.org/2000/svg";

/** Redibuja la escultura reusando los mismos trazos; devuelve la funcion que pinta. */
export function createPainter(svg: SVGSVGElement): (pose: Pose) => void {
  const pool = [...svg.children] as SVGPathElement[];

  return (pose) => {
    const faces = solidFaces(pose);
    while (pool.length < faces.length) {
      const path = document.createElementNS(SVG_NS, "path");
      svg.append(path);
      pool.push(path);
    }
    pool.forEach((path, i) => {
      const face = faces[i];
      path.style.display = face ? "" : "none";
      if (!face) return;
      path.setAttribute("d", face.d);
      path.setAttribute("class", face.kind);
    });
  };
}
