import type { LoaderProps } from "../types.js";
import { LoaderFrame } from "./common.js";

export function TileMosaic(props: LoaderProps) {
  return (
    <LoaderFrame
      {...props}
      defaultMessage="Preparing thumbnails..."
      label="Tile Mosaic loading state"
      layout="inline"
      supportsError={false}
    >
      <svg aria-hidden="true" width="2em" height="2em" viewBox="0 0 24 24" fill="currentColor">
        {[[2, 2], [13, 2], [13, 13], [2, 13]].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="9" height="9" rx="2" style={{ transformBox: "fill-box", transformOrigin: "center", animation: `ol-empty-dot 1.6s ${i * 0.4}s infinite` }} />
        ))}
      </svg>
    </LoaderFrame>
  );
}
