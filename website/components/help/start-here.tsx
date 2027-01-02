import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { Texture } from "@/components/ui/texture";
import { startGuides } from "@/lib/help";
import { links } from "@/lib/links";
import { GuideScene } from "./guide-scene";

/** When a part of a picture plays, in milliseconds. */
const at = (delay: number, duration?: number) =>
  ({ "--delay": `${delay}ms`, "--duration": duration && `${duration}ms`, "--from": "0 8px" }) as CSSProperties;

const card = "overflow-hidden rounded-[10px] bg-white text-b3 text-grey-8";
const head = "flex justify-between bg-grey-0 px-4 py-2.5";
const row = "flex items-center justify-between px-4 py-2.25 not-nth-2:border-t not-nth-2:border-grey-1";

function Business() {
  return (
    <div className={`${card} w-68`}>
      <p className={head}>Your business</p>
      {[
        ["Name", "Kemi Foods"],
        ["Country", "Nigeria"],
        ["Currency", "NGN"],
      ].map(([name, value], index) => (
        <p key={name} className={row}>
          <span className="text-grey-6">{name}</span>
          <span className="scene-part" data-move="arrive" style={at(200 + index * 180)}>
            {value}
          </span>
        </p>
      ))}
      <p className={row}>
        <span className="text-grey-6">Charge VAT</span>
        <span className="scene-part flex items-center gap-2.5 font-medium text-blue-5" data-move="arrive" style={at(800)}>
          7.5%
          <span className="flex h-4.5 w-7.5 justify-end rounded-full bg-blue-5 p-0.5">
            <span className="size-3.5 rounded-full bg-white" />
          </span>
        </span>
      </p>
    </div>
  );
}

/** Which column of the spreadsheet goes where: the middle of each row, out of 168. */
const matches = [
  { from: 61, to: 103.5, line: "stroke-blue-5", dot: "bg-blue-5" },
  { from: 103.5, to: 146.5, line: "stroke-yellow-5", dot: "bg-yellow-5" },
  { from: 146.5, to: 61, line: "stroke-warm-5", dot: "bg-warm-5" },
];

function Columns() {
  const column = (title: string, names: string[]) => (
    <div className={`${card} w-30 text-grey-7 xl:w-32`}>
      <p className={`${head} text-grey-8`}>{title}</p>
      {names.map((name) => (
        <p key={name} className={`${row} py-2.75`}>
          {name}
        </p>
      ))}
    </div>
  );
  const dot = "absolute size-2.75 -translate-1/2 rounded-full border-[1.5px] border-white";

  return (
    <div className="flex h-42">
      {column("customers.xlsx", ["Name", "Phone", "Owes"])}
      <div className="relative w-10.5 xl:w-14">
        <svg viewBox="0 0 56 168" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
          {matches.map(({ from, to, line }, index) => (
            <path
              key={line}
              d={`M0 ${from}C28 ${from} 28 ${to} 56 ${to}`}
              pathLength={1}
              data-move="draw"
              style={at(250 + index * 280, 700)}
              className={`scene-part fill-none stroke-2 ${line}`}
            />
          ))}
        </svg>
        {matches.map(({ from, to, dot: colour }) => (
          <span key={colour}>
            <span style={{ top: from, left: 0 }} className={`${dot} ${colour}`} />
            <span style={{ top: to, left: "100%" }} className={`${dot} ${colour}`} />
          </span>
        ))}
      </div>
      {column("Tax GO", ["Balance", "Customer", "Phone"])}
    </div>
  );
}

function Invoice() {
  return (
    <div className={`${card} w-68`}>
      <p className={head}>
        Invoice 0001 <span className="text-grey-4">Bola Stores</span>
      </p>
      <p className={row}>
        <span className="text-grey-6">Lunch for 40</span> 80,000.00
      </p>
      <p className={`${row} text-warm-6`}>
        <span className="scene-part" data-move="arrive" style={at(350)}>
          VAT 7.5%
        </span>
        <span className="scene-part" data-move="arrive" style={at(550)}>
          6,000.00
        </span>
      </p>
      <p className={`${row} py-3`}>
        Total
        <span className="scene-part text-b2 font-medium" data-move="arrive" style={at(900)}>
          NGN 86,000.00
        </span>
      </p>
    </div>
  );
}

/** One picture for each guide in `startGuides`, in the same order. */
const pictures: { texture: string; label: string; art: ReactNode }[] = [
  {
    texture: "suite-crm",
    label: "Business details for Kemi Foods: Nigeria, NGN, and VAT at 7.5% switched on",
    art: <Business />,
  },
  {
    texture: "suite-accounting",
    label: "Columns in a spreadsheet matched to customer, phone and balance in Tax GO",
    art: <Columns />,
  },
  {
    texture: "suite-invoicing",
    label: "An invoice for 80,000.00 with 6,000.00 VAT added, NGN 86,000.00 in total",
    art: <Invoice />,
  },
];

export function StartHere() {
  return (
    <section aria-labelledby="start-here" className="bg-brand-wash py-14 lg:py-20">
      <div className="wrap">
        <SectionHeading id="start-here" label="Start here" title="New to Tax GO?" centred>
          Three short guides to get you going.
        </SectionHeading>
        <Reveal as="ol" gap={0.14} className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          {startGuides.map((guide, index) => (
            <RevealItem
              as="li"
              key={guide.title}
              className="group/step relative rounded-[20px] border border-grey-2 bg-white p-2.75 transition-colors duration-300 hover:border-brand-2"
            >
              <div className="relative isolate flex h-60 items-center justify-center overflow-hidden rounded-xl lg:h-75">
                <div className="absolute inset-0 -z-10 transition-[scale] duration-700 ease-out-soft group-hover/step:scale-108">
                  <Texture name={pictures[index].texture} sizes="(width >= 64rem) 381px, 92vw" />
                </div>
                <div className="lg:max-xl:scale-85">
                  <GuideScene label={pictures[index].label} wait={index * 300}>
                    {pictures[index].art}
                  </GuideScene>
                </div>
              </div>
              <div className="px-2 pt-6 pb-2 lg:pt-8">
                <p className="inline-block rounded-full bg-grey-1 px-3 py-1 text-b3 text-grey-8">
                  Step {index + 1}
                </p>
                <h3 className="mt-3 text-b2 font-medium text-grey-8 lg:text-s2">
                  <Link
                    href={links.guide}
                    className="outline-none after:absolute after:inset-0 after:rounded-[20px] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-brand-5"
                  >
                    {guide.title}
                  </Link>
                </h3>
                <p className="mt-3 text-b3 lg:text-b2">{guide.text}</p>
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
