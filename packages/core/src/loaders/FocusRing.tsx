import type { LoaderProps } from "../types.js";
import { LoaderFrame } from "./common.js";

export function FocusRing(props: LoaderProps) {
  return (
    <LoaderFrame
      {...props}
      defaultMessage="Focusing camera..."
      label="Focus Ring loading state"
      layout="inline"
      supportsError={false}
    >
      <svg aria-hidden="true" width="2em" height="2em" viewBox="0 0 24 24" fill="currentColor">
        <path fill="none" stroke="currentColor" strokeWidth="2" d="M2 8V2h6m8 0h6v6M2 16v6h6m8 0h6v-6" />
        <circle cx="12" cy="12" r="5" style={{ transformOrigin: "center", animation: "ol-empty-dot 1.6s ease-in-out infinite" }} />
      </svg>
    </LoaderFrame>
  );
}
