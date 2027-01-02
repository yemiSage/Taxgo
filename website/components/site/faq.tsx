import { Reveal, RevealItem } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import type { Faq as FaqItem } from "@/lib/faqs";
import { links } from "@/lib/links";

export function Faq({
  title,
  intro,
  help = "Let’s find the right setup for your business.",
  items,
  tight = false,
  className = "",
}: {
  title: string;
  intro: string;
  help?: string;
  items: FaqItem[];
  /** Leaves out the space above on a phone, when the section before already has it. */
  tight?: boolean;
  /** Other space above and below, where the design has it. */
  className?: string;
}) {
  return (
    <section className={`lg:py-36 ${tight ? "" : "pt-14"} ${className}`}>
      <div className="wrap grid gap-8 lg:grid-cols-[380fr_1px_803fr] lg:grid-rows-[auto_1fr]">
        <Reveal className="lg:col-start-1">
          <RevealItem as="h2" className="font-display text-s2 font-bold text-grey-8 lg:text-h1">
            {title}
          </RevealItem>
          <RevealItem as="p" className="mt-3 max-w-80 text-b3 lg:mt-5 lg:text-b2">
            {intro}
          </RevealItem>
        </Reveal>

        <span className="hidden w-px bg-grey-2 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:block" />

        <Reveal gap={0.07} className="space-y-3 lg:col-start-3 lg:row-span-2 lg:row-start-1">
          {items.map((item, index) => (
            <RevealItem key={item.question}>
              <details
                id={item.id}
                // Pages you have visited stay in the document, so each page needs its own name.
                name={`faq-${title}`}
                open={index === 0}
                className="disclosure group scroll-mt-24 rounded-[20px] border-[1.5px] border-grey-2 bg-white transition-colors duration-300 hover:border-brand-2"
              >
                <summary className="group/question flex list-none items-center justify-between gap-4 rounded-[20px] p-5 text-b2 font-medium text-warm-9 transition-[padding] duration-250 group-open:pb-3 lg:gap-5 lg:py-5 lg:pr-5.5 lg:pl-6 lg:text-b1 lg:group-open:pt-5.5 lg:group-open:pb-3">
                  {item.question}
                  <span className="grid size-7.5 shrink-0 place-items-center rounded-full bg-grey-8 text-white transition duration-250 group-open:rotate-180 group-hover/question:bg-brand-5">
                    <Icon name="chevron-down" size={16} />
                  </span>
                </summary>
                <p className="max-w-[690px] px-5 pb-5 text-b3 text-grey-7 lg:box-content lg:px-6 lg:pb-5.5 lg:text-b2">
                  {item.answer}
                </p>
              </details>
            </RevealItem>
          ))}
        </Reveal>

        <Reveal
          solo
          delay={0.15}
          className="rounded-3xl bg-warm-9 p-6 lg:col-start-1 lg:-mt-3 lg:self-start lg:rounded-[32px] lg:p-7"
        >
          <h3 className="text-b2 font-semibold text-grey-1 lg:text-b1">Still have a question?</h3>
          <p className="mt-2.5 mb-5 text-b3 text-white/80 lg:mb-9 lg:text-b2">{help}</p>
          <ButtonLink href={links.contact} look="pale" className="w-full lg:w-auto">
            Contact us
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
