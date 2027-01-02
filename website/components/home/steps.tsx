import Link from "next/link";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { Arrow } from "@/components/ui/arrow";
import { Texture } from "@/components/ui/texture";
import { links } from "@/lib/links";
import { ScenePicture } from "./scene";

const steps = [
  {
    title: "She reads everything",
    text: "All your business data, in one place.",
    texture: "7861de93",
    height: 260,
    alt: "A chat where Tax GO reads a receipt and prepares the entry",
  },
  {
    title: "She does the work",
    text: "Books, bank and payroll, done for you.",
    texture: "29301eab",
    height: 276,
    alt: "Tax GO running January payroll, one step at a time",
  },
  {
    title: "She brings you the decisions",
    text: "Flags the risks, so you make the call.",
    texture: "d1891573",
    height: 256,
    alt: "Tax GO warning that cash is tight and drafting a reminder",
  },
];

export function HomeSteps() {
  return (
    <section className="bg-brand-wash py-14 lg:py-20">
      <div className="wrap">
        <Reveal className="mx-auto flex max-w-180 flex-col items-center text-center">
          <RevealItem as="p" className="text-b3 font-bold text-brand-7 uppercase">
            How she works
          </RevealItem>
          <RevealItem as="h2" className="mt-3 font-display text-s2 font-semibold text-grey-8 lg:text-h3">
            You ask. She understands. She analyses. She delivers.
          </RevealItem>
          <RevealItem as="p" className="mt-3 max-w-168 text-b3 text-[#2b302c] lg:text-b2">
            Tax GO is more than accounting software. She is your intelligent AI business assistant, built to
            understand your business, analyse your financial information, automate routine work and help you
            make better decisions.
          </RevealItem>
        </Reveal>

        <Reveal as="ol" gap={0.14} className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          {steps.map((step, index) => (
            <RevealItem
              as="li"
              key={step.title}
              className="group/step rounded-[20px] border border-grey-2 bg-white p-3 transition-colors duration-300 hover:border-brand-2"
            >
              <div className="relative isolate flex items-center justify-center overflow-hidden rounded-xl bg-grey-2 py-5 lg:h-84 lg:py-0">
                <div className="absolute inset-0 -z-10 transition-[scale] duration-700 ease-out-soft group-hover/step:scale-108">
                  <Texture name={step.texture} sizes="(width >= 64rem) 381px, 92vw" />
                </div>
                <ScenePicture
                  name={`step-${index + 1}`}
                  alt={step.alt}
                  width={320}
                  height={step.height}
                  wait={index * 300}
                  className="w-[94%] max-w-80"
                />
              </div>
              <div className="px-2 pt-6 pb-2 lg:pt-8">
                <p className="inline-block rounded-full bg-warm-0 px-3 py-1 text-b3 text-warm-8">
                  Step {index + 1}
                </p>
                <h3 className="mt-3 text-b2 font-medium text-grey-8 lg:text-s2">{step.title}</h3>
                <p className="mt-3 text-b3 lg:text-b2">{step.text}</p>
              </div>
            </RevealItem>
          ))}
        </Reveal>

        <p className="mt-8 text-center lg:mt-10">
          <Link
            href={links.how}
            className="inline-flex items-center gap-2 text-b3 font-bold text-brand-7 underline underline-offset-4 lg:text-b2"
          >
            See more
            <span className="sr-only"> about how she works</span>
            <Arrow />
          </Link>
        </p>
      </div>
    </section>
  );
}
