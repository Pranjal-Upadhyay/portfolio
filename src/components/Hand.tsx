import type { Ref } from "react";
import { drawHand, HAND_VIEWBOX, type HandLayer, type Pose } from "@/lib/hand";

const { x, y, width, height } = HAND_VIEWBOX;

type Props = { pose: Pose; points?: boolean; ref?: Ref<SVGSVGElement> };

/** Decorative. Each layer is a single path, so animating it only means replacing its `d`. */
export function Hand({ pose, points = true, ref }: Props) {
  const drawing = drawHand(pose);
  const layers: HandLayer[] = points ? ["arm", "palm", "fingers", "bones", "points"] : ["arm", "palm", "fingers"];
  return (
    <svg ref={ref} className="hand" viewBox={`${x} ${y} ${width} ${height}`} aria-hidden="true">
      {layers.map((layer) => (
        <path key={layer} data-layer={layer} d={drawing[layer]} />
      ))}
    </svg>
  );
}
