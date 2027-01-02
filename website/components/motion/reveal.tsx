"use client";

import { useRef, type ComponentType, type Ref } from "react";
import { m, stagger, useInView, type HTMLMotionProps, type Variants } from "motion/react";
import { DESKTOP_MOTION } from "@/lib/motion";

type Moving = ComponentType<HTMLMotionProps<"div"> & { ref?: Ref<HTMLDivElement> }>;

const { div, ul, ol, li, p, h2, table } = m;
const elements = { div, ul, ol, li, p, h2, table } as Record<Tag, unknown> as Record<Tag, Moving>;

type Tag = "div" | "ul" | "ol" | "li" | "p" | "h2" | "table";
type Props = Omit<HTMLMotionProps<"div">, "ref" | "initial" | "animate" | "variants"> & { as?: Tag };

const ease = [0.22, 1, 0.36, 1] as const;

const out = { opacity: 0, y: 28 };
const transition = { duration: 0.8, ease };
/** In place at once. */
const still = { opacity: 1, y: 0, transition: { duration: 0 } };

/** No `delay` here, not even an undefined one: it would replace the wait that the group gives each item. */
const item: Variants = { out, still, in: { opacity: 1, y: 0, transition } };
const itemAfter = (delay: number): Variants => ({
  out,
  still,
  in: { opacity: 1, y: 0, transition: { ...transition, delay } },
});

/**
 * Eases its content in, once, when it is scrolled into view. Put a `RevealItem`
 * around each thing that should follow the one before, or use `solo` to move
 * the element itself. Phones fade whole sections instead (`SectionFade`), and
 * people who prefer less motion see everything in place from the start
 * (`[data-reveal]` in globals.css).
 */
export function Reveal({
  as = "div",
  solo = false,
  delay = 0,
  gap = 0.09,
  ...props
}: Props & {
  solo?: boolean;
  /** Seconds to wait first. */
  delay?: number;
  /** Seconds between one `RevealItem` and the next. */
  gap?: number;
}) {
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, margin: "0px 0px -12% 0px" });
  const Element = elements[as];
  // Phones must not move the pieces at all, not even unseen: it would cut the fade of their section short.
  const entrance = () => (matchMedia(DESKTOP_MOTION).matches ? "in" : "still");

  return (
    <Element
      ref={box}
      data-seen={seen}
      data-reveal={solo || undefined}
      initial="out"
      animate={seen ? entrance() : "out"}
      variants={
        solo
          ? itemAfter(delay)
          : { out: {}, still: {}, in: { transition: { delayChildren: stagger(gap, { startDelay: delay }) } } }
      }
      {...props}
    />
  );
}

/** One thing inside a `Reveal`. */
export function RevealItem({ as = "div", ...props }: Props) {
  const Element = elements[as];
  return <Element data-reveal variants={item} {...props} />;
}

/** A picture inside a `Reveal` that settles into its frame: it starts slightly larger. */
export function SettleItem(props: Omit<Props, "as">) {
  return (
    <m.div
      data-reveal
      variants={{
        out: { scale: 1.12 },
        still: { scale: 1, transition: { duration: 0 } },
        in: { scale: 1, transition: { duration: 1.8, ease } },
      }}
      {...props}
    />
  );
}
