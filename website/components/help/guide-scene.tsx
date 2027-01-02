"use client";

import { useRef, type ReactNode } from "react";
import { DESKTOP_MOTION, usePlayWhenSeen } from "@/lib/motion";

/** Plays the `scene-part`s inside it once, when it is scrolled into view on a desktop. */
export function GuideScene({
  label,
  wait,
  children,
}: {
  /** What the picture shows, for people who cannot see it. */
  label: string;
  /** Milliseconds to hold back, so neighbours start one after another. */
  wait: number;
  children: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const state = usePlayWhenSeen(box, wait, DESKTOP_MOTION);

  return (
    <div ref={box} role="img" aria-label={label} data-scene={state}>
      {children}
    </div>
  );
}
