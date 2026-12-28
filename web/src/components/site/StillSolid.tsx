import { facesMarkup, STEP_VIEWBOX, type Pose } from "@/lib/solid";

/** La escultura quieta. Es lo que se ve sin JavaScript o con movimiento reducido. */
export function StillSolid({ pose }: { pose: Pose }) {
  return (
    <svg
      viewBox={STEP_VIEWBOX}
      className="solid"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: facesMarkup(pose) }}
    />
  );
}
