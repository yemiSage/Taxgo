"use client";

import { useRef, type CSSProperties } from "react";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { usePlayWhenSeen } from "@/lib/motion";

type Part = { name: string; dot: string; line: string; side: "above" | "below" };

const parts = {
  detail: { name: "Detail", dot: "bg-warm-4", line: "decoration-warm-2", side: "above" },
  period: { name: "Period", dot: "bg-blue-5", line: "decoration-[#bcd3f8]", side: "below" },
  topic: { name: "Topic", dot: "bg-yellow-5", line: "decoration-yellow-1", side: "above" },
  action: { name: "Action", dot: "bg-brand-5", line: "decoration-brand-1", side: "below" },
} satisfies Record<string, Part>;

const sentence: { text: string; part?: Part }[] = [
  { text: "Give me a " },
  { text: "full analysis", part: parts.detail },
  { text: " of " },
  { text: "last quarter’s", part: parts.period },
  { text: " " },
  { text: "sales", part: parts.topic },
  { text: " and " },
  { text: "recommend what to improve", part: parts.action },
  { text: "." },
];

/** Milliseconds: before the first letter, and between letters. */
const START = 300;
const STEP = 38;

const whole = sentence.map(({ text }) => text).join("");
const typedAt = (letter: number) => START + letter * STEP;
const delay = (ms: number, more?: Record<string, string | number>) =>
  ({ "--delay": `${ms}ms`, ...more }) as CSSProperties;

/** Letters that appear one after another. `from` is the place of the first one in the sentence. */
function Typed({ text, from }: { text: string; from: number }) {
  return [...text].map((letter, index) => (
    <span
      key={index}
      className="typed"
      data-last={from + index === whole.length - 1 || undefined}
      style={delay(typedAt(from + index))}
    >
      {letter}
    </span>
  ));
}

/** A coloured phrase. The labels alternate above and below the question. */
function Phrase({ part, text, from }: { part: Part; text: string; from: number }) {
  const above = part.side === "above";
  const typed = typedAt(from + text.length);
  return (
    <span
      className={`relative underline decoration-[11px] underline-offset-[-5px] [text-decoration-skip-ink:none] ${part.line}`}
    >
      <Typed text={text} from={from} />
      <span
        className={`absolute left-1/2 flex -translate-x-1/2 items-center ${
          above ? "bottom-full mb-1 flex-col" : "top-full mt-1.5 flex-col-reverse"
        }`}
      >
        <span
          data-move="arrive"
          style={delay(typed + 250, { "--from": above ? "0 6px" : "0 -6px" })}
          className="scene-part text-b1 font-medium text-grey-8"
        >
          {part.name}
        </span>
        <span className={`relative h-26 w-1 sm:w-0.5 ${above ? "mt-2.5" : "mb-2.5"}`}>
          <span
            data-move={above ? "grow-up" : "grow-down"}
            style={delay(typed)}
            className="scene-part absolute inset-0 bg-grey-5"
          />
          <span
            data-move="arrive"
            style={delay(typed, { "--from-scale": 0 })}
            className={`scene-part absolute left-[calc(50%-5px)] size-2.5 rounded-full ${part.dot} ${
              above ? "-bottom-1.25" : "-top-1.25"
            }`}
          />
        </span>
      </span>
    </span>
  );
}

/** The question types itself in when it is scrolled into view. */
export function Formula() {
  const box = useRef<HTMLDivElement>(null);
  const state = usePlayWhenSeen(box);

  return (
    <section className="pt-14 lg:py-20">
      <div className="wrap">
        <Reveal className="flex flex-col items-center text-center">
          <RevealItem>
            <Eyebrow className="h-10">The Tax GO formula</Eyebrow>
          </RevealItem>
          <RevealItem as="h2" className="mt-1 font-display text-s2 font-medium text-grey-8 lg:mt-3 lg:text-h1">
            Better answers, by design.
          </RevealItem>
          <RevealItem as="p" className="mt-2 text-b3 lg:mt-3 lg:text-b2">
            Every good question has four parts.
          </RevealItem>
        </Reveal>

        <div
          ref={box}
          data-scene={state}
          className="mt-8 rounded-[20px] bg-grey-0 bg-[radial-gradient(var(--color-grey-3)_1px,transparent_1px)] bg-size-[24px_24px] grid place-items-center [container-type:inline-size] max-lg:aspect-[1248/440] lg:mt-10 lg:h-110"
        >
          {/* Scale the complete 1248px desktop diagram to the available width on small screens. */}
          <div className="flex h-24 items-center gap-7 rounded-full border-[1.5px] border-grey-2 bg-white pr-5 pl-10 max-lg:[zoom:tan(atan2(100cqw,78rem))] max-lg:w-278.25 max-lg:justify-between min-[90rem]:w-278.25 min-[90rem]:justify-between">
            <p className="sr-only">{whole}</p>
            <p
              aria-hidden="true"
              style={{ "--step": `${STEP}ms` } as CSSProperties}
              className="text-s1 whitespace-nowrap text-grey-8 lg:text-[1.7vw] xl:text-s2 min-[90rem]:text-s1"
            >
              {sentence.map(({ text, part }, index) => {
                const from = sentence
                  .slice(0, index)
                  .reduce((letters, piece) => letters + piece.text.length, 0);
                return part ? (
                  <Phrase key={index} part={part} text={text} from={from} />
                ) : (
                  <Typed key={index} text={text} from={from} />
                );
              })}
            </p>
            <span
              aria-hidden="true"
              data-move="press"
              style={delay(typedAt(whole.length) + 600)}
              className="scene-part grid size-14 shrink-0 place-items-center rounded-full bg-brand-7 text-white"
            >
              <svg viewBox="0 0 24 24" fill="none" className="size-7">
                <path
                  d="M12 20V4M4.5 11.5 12 4l7.5 7.5"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </div>

        <p className="mt-6 text-center text-b3 text-grey-6 lg:mt-10 lg:text-b2">
          Always check important figures against your own records.
        </p>
      </div>
    </section>
  );
}
