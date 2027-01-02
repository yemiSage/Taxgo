import type { ReactNode } from "react";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { LogoMark } from "@/components/ui/logo";
import { Texture } from "@/components/ui/texture";
import { Face } from "./face";
import { at } from "./play";
import { Scene } from "./scene";

/** Pictures are 268 wide on phones and 228 on a desktop. */
const panel = "rounded-[18px] bg-white text-left text-b3 text-grey-8";

function Ask() {
  return (
    <div className={`${panel} w-67 p-4 pb-3 lg:w-57`}>
      <p data-move="type" style={at(200, { duration: 1100 })} className="scene-part">
        I need help with my year-end accounts and tax returns.
      </p>
      <p className="mt-5 flex items-center justify-between text-grey-6">
        <Icon name="plus-24" size={22} />
        <span
          data-move="press"
          style={at(1400, { duration: 400 })}
          className="scene-part flex size-9 items-center justify-center rounded-full bg-brand-7 text-white"
        >
          <Icon name="arrow-up" size={18} />
        </span>
      </p>
    </div>
  );
}

function Prepare() {
  return (
    <div className="relative w-60.5 pl-16.5 text-b3 text-grey-8">
      <div className="space-y-2">
        {["Bank lines", "Invoices", "Payroll", "2 receipts"].map((name, index, all) => {
          const open = index === all.length - 1;
          return (
            <p
              key={name}
              data-move="arrive"
              style={at(250 + index * 200, { from: "-12px 0" })}
              className={`scene-part flex h-9 items-center justify-between rounded-xl bg-white pr-3 pl-14.5 ${
                open ? "font-medium text-warm-6" : ""
              }`}
            >
              {name}
              <Icon
                name={open ? "close-solid" : "tick-solid"}
                size={18}
                className={open ? "text-warm-5" : "text-blue-5"}
              />
            </p>
          );
        })}
      </div>
      <span className="absolute top-1/2 left-0 flex size-28 -translate-y-1/2 items-center justify-center rounded-full border-8 border-sky-2 bg-white text-b1 font-medium">
        <svg viewBox="0 0 90 90" className="absolute size-22.5 -rotate-90 fill-none stroke-[7]">
          <circle cx="45" cy="45" r="41.5" className="stroke-sky-1" />
          <path
            d="M86.5 45A41.5 41.5 0 1 1 81.36 25"
            pathLength={1}
            data-move="draw"
            style={at(250, { duration: 1400 })}
            className="scene-part stroke-blue-5"
          />
        </svg>
        92%
      </span>
    </div>
  );
}

function Check() {
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className={`${panel} w-67 overflow-hidden lg:w-57`}>
        {[
          ["Income", "8,140,000"],
          ["Expenses", "3,265,000"],
          ["VAT due", "365,625"],
        ].map(([name, amount], index) => (
          <p key={name} className="relative isolate flex h-10 items-center justify-between px-4">
            {index === 2 && (
              <span
                data-move="grow-right"
                style={at(400, { duration: 600 })}
                className="scene-part absolute inset-0 -z-10 bg-[#fff1c7]"
              />
            )}
            <span className="text-grey-6">{name}</span>
            <span className="font-medium">{amount}</span>
          </p>
        ))}
      </div>
      <p
        data-move="arrive"
        style={at(900, { from: "0 12px", duration: 600 })}
        className="scene-part flex items-center gap-2 rounded-full bg-warm-9 p-1.5 pr-4 text-b3 font-medium text-white"
      >
        <Face name="ngozi" size={32} className="rounded-full" />
        Checked. VAT is right.
      </p>
    </div>
  );
}

function Approve() {
  return (
    <div className={`${panel} w-67 p-4 lg:w-57`}>
      <p className="flex justify-between">
        <span className="font-medium">Year-end accounts</span>
        <span className="text-grey-5">2026</span>
      </p>
      <div className="mt-3.5 h-12.5 border-b border-grey-2 pl-2.5">
        <svg viewBox="0 0 146 37" width={146} height={37} className="overflow-visible fill-none">
          <path
            d="M1 27.2C13 3.2 25 -4.8 27 5.2C29 17.2 9 37.2 15 35.2C27 31.2 35 11.2 43 13.2C49 15.2 37 31.2 45 29.2C55 27.2 59 11.2 67 13.2C73 15.2 63 29.2 71 28.2C83 27.2 87 5.2 97 1.2C105 -.8 91 31.2 99 29.2C111 27.2 121 17.2 145 19.2"
            pathLength={1}
            strokeLinecap="round"
            data-move="draw"
            style={at(300, { duration: 1300 })}
            className="scene-part stroke-[#1b4a9c] stroke-2"
          />
        </svg>
      </div>
      <p
        data-move="press"
        style={at(1700, { duration: 400 })}
        className="scene-part mt-3.5 rounded-full bg-brand-5 py-2.5 text-center font-medium text-white"
      >
        Approve
      </p>
    </div>
  );
}

const steps: { title: string; text: string; texture: string; label: string; art: ReactNode }[] = [
  {
    title: "Ask Tax GO",
    text: "Describe your problem or request in everyday language.",
    texture: "suite-crm",
    label: "A message: I need help with my year-end accounts and tax returns",
    art: <Ask />,
  },
  {
    title: "She prepares the work",
    text: "Your records organised, with anything outstanding marked for review.",
    texture: "suite-manufacturing",
    label: "92% ready: bank lines, invoices and payroll are done, two receipts are missing",
    art: <Prepare />,
  },
  {
    title: "Your accountant steps in",
    text: "Your own, or a partner you chose, applies professional judgement.",
    texture: "peach-contours",
    label: "VAT due of 365,625, checked by your accountant",
    art: <Check />,
  },
  {
    title: "You review and approve",
    text: "You keep control of every important financial decision.",
    texture: "suite-finance",
    label: "Year-end accounts for 2026, signed and ready to approve",
    art: <Approve />,
  },
];

/** A hairline across the whole section, or down it. */
const guide = "absolute bg-[#dcebdf]";

export function FourSteps() {
  return (
    <section aria-labelledby="four-steps" className="overflow-hidden bg-brand-wash">
      <div className="wrap relative py-14 lg:pt-20 lg:pb-26">
        <span className={`${guide} inset-y-0 left-2 w-px md:left-5 xl:left-18`} />
        <span className={`${guide} inset-y-0 right-2 w-px md:right-5 xl:right-18`} />

        <Reveal className="text-center">
          <RevealItem>
            <Eyebrow className="justify-center max-lg:before:size-2.5 lg:h-10 lg:text-b2">How it fits together</Eyebrow>
          </RevealItem>
          <RevealItem as="h2" id="four-steps" className="mt-3 font-display text-s2 font-medium text-grey-8 lg:text-h1">
            Tax&nbsp;GO{" "}
            <span aria-hidden="true" className="mx-1 inline-flex align-middle lg:mx-1.5 lg:-mt-2">
              <span className="flex size-8 -rotate-8 items-center justify-center rounded-[10px] border border-grey-2 bg-white lg:size-14 lg:rounded-2xl">
                <LogoMark id="steps-mark" className="size-5 lg:size-9" />
              </span>
              <Face
                name="ngozi"
                size={56}
                className="-ml-0.5 size-8 rotate-8 rounded-[10px] border-2 border-white lg:size-14 lg:rounded-2xl lg:border-3"
              />
            </span>{" "}
            and your <br className="lg:hidden" />
            accountant, <br className="hidden lg:block" />
            in four steps
          </RevealItem>
        </Reveal>

        <div className="relative mt-8 py-3 lg:mt-12 lg:py-6">
          <span className={`${guide} top-0 left-1/2 h-px w-screen -translate-x-1/2`} />
          <span className={`${guide} bottom-0 left-1/2 h-px w-screen -translate-x-1/2`} />
          <Reveal as="ol" gap={0.12} className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6 xl:grid-cols-4">
            {steps.map((step, index) => (
              <RevealItem
                as="li"
                key={step.title}
                className="group/step rounded-[28px] border border-grey-2 bg-white p-2 pb-6 text-center transition-colors duration-300 hover:border-brand-2"
              >
                <div className="relative isolate flex h-54 items-center justify-center overflow-hidden rounded-[20px]">
                  <div className="absolute -inset-[35%] -z-10 transition-[scale] duration-700 ease-out-soft group-hover/step:scale-108">
                    <Texture name={step.texture} sizes="(width >= 80rem) 470px, (width >= 48rem) 78vw, 156vw" />
                  </div>
                  <Scene label={step.label} wait={300 + index * 350}>
                    {step.art}
                  </Scene>
                </div>
                <div className="mx-auto mt-5 max-w-67 px-2 text-b3">
                  <p className="text-grey-6">Step {index + 1}</p>
                  <h3 className="mt-2 text-b1 font-medium text-grey-8">{step.title}</h3>
                  <p className="mt-2">{step.text}</p>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
