import type { LoaderProps } from "../types.js";
import { LoaderFrame } from "./common.js";

export function MapRadar(props: LoaderProps) {
  return (
    <LoaderFrame
      {...props}
      defaultMessage="Locating nearby places..."
      label="Map Radar loading state"
      layout="inline"
      supportsError={false}
    >
      <svg aria-hidden="true" width="2em" height="2em" viewBox="0 0 24 24" fill="currentColor">
        <g fill="none" stroke="currentColor" opacity="0.45">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="5" />
        </g>
        <path d="M12 12V2l4 1z" style={{ transformOrigin: "center", animation: "ol-spin 2s linear infinite" }} />
      </svg>
    </LoaderFrame>
  );
}
