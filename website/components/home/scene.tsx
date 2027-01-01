"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import { usePlayWhenSeen } from "@/lib/motion";
import { scenes, type ScenePart } from "@/lib/scenes";

/**
 * A picture in separate parts, laid over each other so they can move. On its
 * own this is simply the finished picture; it plays inside an element with
 * `data-scene="playing"` (the styles are `.scene-part` in globals.css).
 */
export function Scene({ name, className }: { name: string; className?: string }) {
  const { file, viewBox, parts } = scenes[name];
  const [left, top, width, height] = viewBox;

  const styleOf = ({ box: [x, y, w, h], delay, duration, ease, from }: ScenePart) =>
    ({
      left: `${((x - left) / width) * 100}%`,
      top: `${((y - top) / height) * 100}%`,
      width: `${(w / width) * 100}%`,
      height: `${(h / height) * 100}%`,
      "--delay": delay && `${delay}ms`,
      "--duration": duration && `${duration}ms`,
      "--ease": ease,
      "--from": from && `${from.x ?? 0} ${from.y ?? 0}`,
      "--from-scale": from?.scale,
      "--from-rotate": from?.rotate,
      "--from-opacity": from?.opacity,
    }) as CSSProperties;

  return (
    <div className={className} style={{ aspectRatio: `${width} / ${height}` }}>
      {parts.map((part) =>
        part.image ? (
          <Image
            key={part.id}
            src={part.image}
            alt=""
            width={part.box[2]}
            height={part.box[3]}
            loading="eager"
            style={styleOf(part)}
            className="absolute"
          />
        ) : (
          <svg
            key={part.id}
            viewBox={part.box.join(" ")}
            aria-hidden="true"
            data-move={part.move}
            style={styleOf(part)}
            className="scene-part absolute overflow-visible"
          >
            <use href={`${file}#${part.group ?? part.id}`} />
          </svg>
        ),
      )}
    </div>
  );
}

const partAnimations = (element: Element) =>
  element.getAnimations({ subtree: true }).filter((animation) => animation instanceof CSSAnimation);

/** Plays every part inside `element` from the start. */
export function replay(element: Element) {
  partAnimations(element).forEach((animation) => {
    animation.cancel();
    animation.play();
  });
}

/**
 * Plays once when scrolled into view, and again on mouse hover. People who
 * prefer less motion get the finished picture.
 */
export function ScenePicture({
  name,
  alt,
  width,
  height,
  wait = 0,
  className,
}: {
  name: string;
  alt: string;
  width: number;
  height: number;
  /** Milliseconds to hold back, so neighbours start one after another. */
  wait?: number;
  className: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const state = usePlayWhenSeen(box, wait);

  return (
    <div
      ref={box}
      role="img"
      aria-label={alt}
      data-scene={state}
      className={className}
      onPointerEnter={({ pointerType, currentTarget }) => {
        const done = partAnimations(currentTarget).every(({ playState }) => playState === "finished");
        if (pointerType === "mouse" && state === "playing" && done) replay(currentTarget);
      }}
    >
      {!state ? (
        <Image src={scenes[name].file} alt="" width={width} height={height} className="h-auto w-full" />
      ) : (
        <Scene name={name} className="relative" />
      )}
    </div>
  );
}
