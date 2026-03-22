// spline-viewer.d.ts
import type { DetailedHTMLProps, HTMLAttributes } from "react";

type SplineViewerElement = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
  url?: string;
  class?: string;
};

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "spline-viewer": SplineViewerElement;
    }
  }
  namespace React {
    namespace JSX {
      interface IntrinsicElements {
        "spline-viewer": SplineViewerElement;
      }
    }
  }
}

export {};
