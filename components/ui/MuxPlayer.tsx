import type { CSSProperties } from "react";

type MuxPlayerProps = {
  playbackId: string;
  title: string;
  videoId: string;
  className?: string;
  autoplayMuted?: boolean;
  loop?: boolean;
  chromeless?: boolean;
};

export default function MuxPlayer({
  playbackId,
  title,
  videoId,
  className,
  autoplayMuted = false,
  loop = false,
  chromeless = false,
}: MuxPlayerProps) {
  return (
    <mux-player
      playback-id={playbackId}
      metadata-video-id={videoId}
      metadata-video-title={title}
      metadata-viewer-user-id="anonymous-site-visitor"
      autoplay={autoplayMuted ? "muted" : undefined}
      muted={autoplayMuted}
      loop={loop}
      preload={autoplayMuted ? "auto" : "metadata"}
      nohotkeys={chromeless}
      className={className}
      style={
        chromeless
          ? ({
              ["--controls" as string]: "none",
              ["--controls-backdrop-color" as string]: "transparent",
              ["--media-object-fit" as string]: "cover",
            } as CSSProperties)
          : undefined
      }
    />
  );
}
