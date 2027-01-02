import type { CSSProperties } from "react";

/** When and from where a part of a picture arrives (`.scene-part` in globals.css). Times are in milliseconds. */
export const at = (
  delay: number,
  { from = "0 8px", duration, scale, opacity }: { from?: string; duration?: number; scale?: number; opacity?: number } = {},
) =>
  ({
    "--delay": `${delay}ms`,
    "--duration": duration && `${duration}ms`,
    "--from": from,
    "--from-scale": scale,
    "--from-opacity": opacity,
  }) as CSSProperties;
