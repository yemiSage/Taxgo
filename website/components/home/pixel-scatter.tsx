"use client";

import { useEffect, useRef } from "react";

/**
 * The moving squares behind the Home hero, ported from the Figma shader
 * "Pixel scatter" (layout 2). It is drawn as a 36 x 15 picture, one pixel per
 * square, and stretched. People who ask for less
 * motion see the still picture underneath.
 */
const COLS = 36;
const ROWS = 15;
const FRAME_MS = 90;
const TWINKLE = 0.07;

type Rgb = readonly [number, number, number];
const background: Rgb = [240, 252, 242];
const light: Rgb = [195, 229, 201];
const pale: Rgb = [213, 238, 217];
const middle: Rgb = [144, 207, 157];
const dark: Rgb = [91, 184, 115];
const accent: Rgb = [245, 159, 93];

function hash(a: number, b: number) {
  let n =
    (Math.imul(a + 512, 374761393) + Math.imul(b + 512, 668265263) + Math.imul(2, 2246822519 | 0)) >>> 0;
  n = Math.imul(n ^ (n >>> 13), 1274126177) >>> 0;
  n = (n ^ (n >>> 16)) >>> 0;
  return (n & 0xffffff) / 16777216;
}

const cells = Array.from({ length: COLS * ROWS }, (_, index) => {
  const x = index % COLS;
  const y = Math.floor(index / COLS);
  const qx = (x + 0.5) / COLS;
  const qy = (y + 0.5) / ROWS;
  const right = 1.18 - Math.hypot((qx - 1.02) * 1.55, (qy - 1) * 0.95);
  const left = 0.86 - Math.hypot((qx + 0.02) * 2.1, qy);
  return {
    base: Math.max(right, left) + (hash(x, y) - 0.5) * 0.62,
    phase: hash(x + 90, y + 40) * Math.PI * 2,
    isAccent: hash(x + 50, y + 77) > 0.968,
  };
});

function colourFor(cell: (typeof cells)[number], seconds: number): Rgb {
  // The twinkle fades in, so the first frame matches the still picture.
  const strength = TWINKLE * Math.min(1, seconds / 3);
  const k = cell.base + strength * Math.sin(seconds * 0.7 + cell.phase);
  if (k < 0.42) return background;
  if (cell.isAccent) return accent;
  if (k < 0.6) return pale;
  if (k < 0.8) return light;
  return k < 1 ? middle : dark;
}

export function PixelScatter() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const allowed = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const image = context.createImageData(COLS, ROWS);
    let frame = 0;
    let last = 0;
    let seconds = 0;
    let onScreen = true;

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const passed = now - last;
      if (passed < FRAME_MS) return;
      last = now;
      seconds += Math.min(passed, 200) / 1000;
      cells.forEach((cell, index) => {
        const [red, green, blue] = colourFor(cell, seconds);
        image.data.set([red, green, blue, 255], index * 4);
      });
      context.putImageData(image, 0, 0);
    };

    const update = () => {
      cancelAnimationFrame(frame);
      canvas.style.visibility = allowed.matches ? "visible" : "hidden";
      if (allowed.matches && onScreen) {
        last = performance.now() - FRAME_MS;
        frame = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    observer.observe(canvas);
    allowed.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      allowed.removeEventListener("change", update);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      width={COLS}
      height={ROWS}
      aria-hidden="true"
      className="invisible absolute inset-0 size-full object-cover [image-rendering:pixelated]"
    />
  );
}
