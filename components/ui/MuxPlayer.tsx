"use client";

import { useEffect, useState } from "react";
import MuxPlayerReact from "@mux/mux-player-react/lazy";
import type { MuxPlayerProps as MuxReactPlayerProps } from "@mux/mux-player-react";

type MuxPlayerProps = {
  playbackId: string;
  title: string;
  videoId: string;
  className?: string;
  poster?: string;
  autoplayMuted?: boolean;
  loop?: boolean;
  chromeless?: boolean;
};

export default function MuxPlayer({
  playbackId,
  title,
  videoId,
  className,
  poster,
  autoplayMuted = false,
  loop = false,
  chromeless = false,
}: MuxPlayerProps) {
  const [allowsMotion, setAllowsMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setAllowsMotion(!mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  const shouldAutoplay = autoplayMuted && allowsMotion;

  return (
    <MuxPlayerReact
      playbackId={playbackId}
      metadataVideoId={videoId}
      metadataVideoTitle={title}
      title={title}
      autoPlay={shouldAutoplay ? "muted" : false}
      muted={shouldAutoplay}
      loop={shouldAutoplay && loop}
      preload={shouldAutoplay ? "auto" : "metadata"}
      poster={poster}
      nohotkeys={chromeless}
      loading={shouldAutoplay ? "page" : "viewport"}
      className={className}
      style={
        ({
          background: "transparent",
          ...(chromeless
            ? {
                ["--controls" as string]: "none",
                ["--controls-backdrop-color" as string]: "transparent",
                ["--media-object-fit" as string]: "cover",
              }
            : {}),
        } as MuxReactPlayerProps["style"])
      }
    />
  );
}
