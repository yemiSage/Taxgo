"use client";

import type { ReactNode } from "react";
import { LazyMotion, MotionConfig } from "motion/react";

const loadFeatures = async () => {
  const features = (await import("./features")).default;
  // Tells globals.css that entrances will play, so it need not show everything itself.
  document.documentElement.dataset.motion = "ready";
  return features;
};

/** Lets every page use Motion (Framer Motion) without slowing down the first load. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
