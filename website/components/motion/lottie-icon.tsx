"use client";

import { useEffect, useRef } from "react";
import type { AnimationItem } from "lottie-web";
import { Icon, type IconName } from "@/components/ui/icon";
import { DESKTOP_MOTION, whenSeen } from "@/lib/motion";

/**
 * An icon that plays a Lottie file once when it is scrolled into view, and
 * again when the pointer enters its card (the nearest `[data-lottie-card]`).
 * The still icon shows until the file is ready, and is all that phones and
 * people who prefer less motion get, so they never download the player.
 *
 * To use another animation, put its file in `public/lottie`. Its last frame
 * should be the finished icon.
 */
export function LottieIcon({ name, size = 24, wait = 0 }: { name: IconName; size?: number; wait?: number }) {
  const box = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = box.current;
    if (!element || !matchMedia(DESKTOP_MOTION).matches) return;
    const card = element.closest("[data-lottie-card]");
    let player: AnimationItem | undefined;
    let timer: ReturnType<typeof setTimeout>;
    let left = false;
    let seen = false;

    const start = () => {
      if (!seen || !player?.isLoaded) return;
      timer = setTimeout(() => player?.goToAndPlay(0, true), wait);
    };
    const replay = () => {
      if (player?.isLoaded && player.isPaused) player.goToAndPlay(0, true);
    };

    const stops = [
      whenSeen(
        element,
        async () => {
          const { default: lottie } = await import("lottie-web/build/player/lottie_light");
          if (left) return;
          player = lottie.loadAnimation({
            container: element,
            renderer: "svg",
            path: `/lottie/${name}.json`,
            autoplay: false,
            loop: false,
          });
          player.addEventListener("DOMLoaded", () => {
            element.dataset.ready = "";
            start();
          });
        },
        { rootMargin: "400px" },
      ),
      whenSeen(
        element,
        () => {
          seen = true;
          start();
        },
        { threshold: 1, rootMargin: "0px 0px -12% 0px" },
      ),
    ];
    card?.addEventListener("pointerenter", replay);

    return () => {
      left = true;
      clearTimeout(timer);
      stops.forEach((stop) => stop());
      card?.removeEventListener("pointerenter", replay);
      delete element.dataset.ready;
      player?.destroy();
    };
  }, [name, wait]);

  return (
    <span className="group/lottie relative block" style={{ width: size, height: size }}>
      <Icon name={name} size={size} className="lottie-still" />
      <span ref={box} aria-hidden="true" className="lottie-box" />
    </span>
  );
}
