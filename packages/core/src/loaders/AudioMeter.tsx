import type { LoaderProps } from "../types.js";
import { LoaderFrame } from "./common.js";

export function AudioMeter(props: LoaderProps) {
  return (
    <LoaderFrame
      {...props}
      defaultMessage="Preparing audio..."
      label="Audio Meter loading state"
      layout="inline"
      supportsError={false}
    >
      <svg aria-hidden="true" width="2em" height="2em" viewBox="0 0 24 24" fill="currentColor">
        {[8, 18, 12].map((height, i) => (
          <rect key={i} x={4 + i * 7} y={(24 - height) / 2} width="3" height={height} rx="1.5" style={{ animation: `ol-pop 1.2s ${i * 0.15}s infinite` }} />
        ))}
      </svg>
    </LoaderFrame>
  );
}
