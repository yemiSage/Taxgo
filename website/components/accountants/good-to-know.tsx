import { Reveal, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { facts } from "@/lib/accountants";

export function GoodToKnow() {
  return (
    <section
      aria-labelledby="good-to-know"
      className="wrap grid gap-4 pt-14 pb-4 lg:grid-cols-[minmax(0,400fr)_minmax(0,776fr)] lg:gap-12 lg:pt-24 lg:pb-10 xl:gap-18"
    >
      <SectionHeading id="good-to-know" label="Good to know" title="Clear about who does what" />
      <Reveal as="ul" gap={0.07}>
        {facts.map((fact) => (
          <RevealItem
            as="li"
            key={fact.title}
            className="border-t border-grey-2 py-5 first:border-0 first:pt-3 xl:flex xl:gap-6 xl:py-6 xl:first:pt-3"
          >
            <h3 className="text-b2 font-medium text-grey-8 lg:text-b1 xl:w-67.5 xl:shrink-0">{fact.title}</h3>
            <p className="mt-1 text-b3 lg:text-b2 xl:mt-0">{fact.text}</p>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}
