"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { onScroll } from "@/lib/motion";

/**
 * The app's home screen. It leans back when the page opens and
 * stands up straight as you scroll to it (`--lean` goes from 1 to 0).
 */
export function HeroScreen() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    if (!matchMedia("(prefers-reduced-motion: no-preference)").matches) return;

    return onScroll(() => {
      const { top, height } = element.getBoundingClientRect();
      const middle = top + window.scrollY + height / 2;
      // Straight by the time its middle is just below the middle of the window.
      const distance = Math.max(220, middle - window.innerHeight * 0.58);
      const lean = Math.min(1, Math.max(0, 1 - window.scrollY / distance));
      element.style.setProperty("--lean", lean.toFixed(4));
    });
  }, []);

  return (
    <div
      ref={stage}
      className="hero-stage relative mt-10 aspect-[310/252] w-full max-w-[310px] md:mt-16 md:aspect-[1035/451] md:max-w-[1035px]"
    >
      <Image
        src="/images/hero/app-screen-phone.svg"
        alt="Tax GO’s home screen on a phone"
        width={310}
        height={252}
        preload
        className="hero-screen h-auto w-full md:hidden"
      />
      <Image
        src="/images/hero/app-screen.svg"
        alt="Tax GO’s home screen: cash today, a box to ask Preston, and every app in one list"
        width={1035}
        height={451}
        preload
        className="hero-screen hidden h-auto w-full md:block"
      />
    </div>
  );
}
