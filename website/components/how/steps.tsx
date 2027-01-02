import { LottieIcon } from "@/components/motion/lottie-icon";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import type { IconName } from "@/components/ui/icon";

const steps: { icon: IconName; title: string; text: string; points: string[] }[] = [
  {
    icon: "document-bulk",
    title: "She reads everything",
    text: "Invoices, receipts, bank feeds, emails, stock counts and sales: all your business data in one place.",
    points: ["Accurate, up-to-date books", "Tax and regulatory compliance"],
  },
  {
    icon: "task-bulk",
    title: "She does the work",
    text: "Posts entries, reconciles bank and receivables, runs payroll, reorders stock and keeps a true double-entry ledger.",
    points: ["Less manual work, fewer errors", "Faster month-end and reporting"],
  },
  {
    icon: "flag-bulk",
    title: "She brings you the decisions",
    text: "Flags unusual items, cash risks and key opportunities, so you can make the right call, faster.",
    points: ["Clear cash flow and early warnings", "More time to focus on growth"],
  },
];

export function HowSteps() {
  return (
    <section className="py-14 lg:py-20">
      <div className="wrap">
        <Reveal className="flex flex-col items-center text-center">
          <RevealItem>
            <Eyebrow className="h-10">In three steps</Eyebrow>
          </RevealItem>
          <RevealItem as="h2" className="mt-1 font-display text-s2 font-medium text-grey-8 lg:mt-3 lg:text-h1">
            How she works
          </RevealItem>
          <RevealItem as="p" className="mt-2 text-b3 lg:mt-3 lg:text-b2">
            From your records to your next decision, all in just three steps.
          </RevealItem>
        </Reveal>

        <Reveal
          as="ol"
          gap={0.16}
          className="relative mt-8 grid gap-4 lg:mt-10 lg:grid-cols-3 lg:gap-8
            lg:before:absolute lg:before:inset-x-[calc((100%-4rem)/6)] lg:before:top-5 lg:before:h-0.5
            lg:before:bg-grey-2 lg:before:bg-linear-to-r lg:before:from-transparent lg:before:via-brand-5
            lg:before:to-transparent lg:before:bg-size-[45%_100%] lg:before:bg-center lg:before:bg-no-repeat
            lg:motion-safe:before:animate-[step-flow_3.6s_linear_infinite]"
        >
          {steps.map((step, index) => (
            <RevealItem as="li" key={step.title} className="relative flex flex-col">
              <span
                aria-hidden="true"
                className="absolute top-6 right-5 grid size-10 place-items-center rounded-full bg-grey-1 text-b2 font-semibold text-grey-8 lg:static lg:relative lg:z-1 lg:mb-7 lg:size-10.5 lg:self-center lg:ring-[5px] lg:ring-white lg:text-[1.125rem]"
              >
                {index + 1}
              </span>
              <div
                data-lottie-card
                className="group/step flex-1 rounded-[20px] border-[1.5px] border-grey-2 bg-white p-5 transition-colors duration-300 hover:border-brand-2 lg:p-7"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-grey-1 text-grey-6 transition-colors duration-300 group-hover/step:bg-brand-0 group-hover/step:text-brand-5">
                  <LottieIcon name={step.icon} wait={300 + index * 160} />
                </span>
                <h3 className="mt-5 text-b1 font-medium text-grey-8 lg:mt-6 lg:text-s2">{step.title}</h3>
                <p className="mt-2 text-b3 lg:min-h-18 lg:text-b2">{step.text}</p>
                <ul className="mt-5 space-y-3 text-b3 lg:mt-6 lg:text-b2">
                  {step.points.map((point) => (
                    <li key={point} className="flex items-center gap-3">
                      <span className="grid size-4 shrink-0 place-items-center rounded-full bg-brand-1 after:size-2 after:rounded-full after:bg-brand-5" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
