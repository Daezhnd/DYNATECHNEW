import type { DetailedHTMLProps, HTMLAttributes } from "react";

type MuxPlayerElementProps = DetailedHTMLProps<
  HTMLAttributes<HTMLElement>,
  HTMLElement
> & {
  "playback-id"?: string;
  "metadata-video-id"?: string;
  "metadata-video-title"?: string;
  "metadata-viewer-user-id"?: string;
  autoplay?: boolean | "muted" | "any";
  loop?: boolean;
  muted?: boolean;
  preload?: "none" | "metadata" | "auto";
  poster?: string;
  nohotkeys?: boolean;
  "default-hidden-captions"?: boolean;
};

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "mux-player": MuxPlayerElementProps;
    }
  }
}

export {};
