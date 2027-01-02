"use client";

import { useId, useState, type ReactNode } from "react";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { Texture } from "@/components/ui/texture";
import { DESKTOP_MOTION, usePinnedRows, usePlayWhenSeen } from "@/lib/motion";
import { Marked } from "./marked";
import { BudgetChart, CashChart, FollowUps, RemindersReady } from "./tip-answers";

type Tip = {
  title: string;
  text: string;
  texture: string;
  lead: string;
  question?: string;
  answer: ReactNode;
};

/** Words in [square brackets] are highlighted. */
const tips: Tip[] = [
  {
    title: "Ask the right questions",
    text: "You don’t need accounting knowledge or technical language. Simply speak to Tax GO in everyday English.",
    texture: "suite-invoicing",
    lead: "Instead of “How is my business doing?”",
    question:
      "“Compare my [sales, operating expenses and net profit] for the [last three months]. Identify areas where costs have increased and [recommend ways to improve] profitability.”",
    answer: (
      <>
        <p className="text-b3 text-grey-6">What you get</p>
        <p className="mt-1 text-b3 lg:text-b2">
          A detailed financial analysis that identifies trends and highlights opportunities to improve.
        </p>
      </>
    ),
  },
  {
    title: "Give Tax GO context",
    text: "She understands your business records, but a little context helps her see what you are trying to achieve.",
    texture: "suite-accounting",
    lead: "Instead of “Can I afford to hire another employee?”",
    question:
      "“Based on my current [cash balance], [average monthly revenue], [operating expenses] and [outstanding receivables], can my business afford to hire [two additional employees] at $4,000 each per month over the [next six months]?”",
    answer: <CashChart />,
  },
  {
    title: "Ask her to perform tasks",
    text: "Tax GO doesn’t just provide information. She can carry out business processes, and you approve the result.",
    texture: "suite-crm",
    lead: "Try asking",
    question:
      "“Review all unpaid customer invoices [older than 30 days], identify the [five largest outstanding balances], prepare polite payment reminders, and show me the messages [for approval before sending].”",
    answer: <RemindersReady />,
  },
  {
    title: "Use her as your Virtual CFO",
    text: "Instead of waiting until month-end, ask her to analyse your financial position whenever you need insight.",
    texture: "suite-finance",
    lead: "Try asking",
    question:
      "“Act as my Virtual CFO. Review the [last six months] of financial performance, compare [actual results against budget], identify unnecessary expenditure, forecast cash flow for the [next 90 days], and recommend [three practical ways] to improve profitability.”",
    answer: <BudgetChart />,
  },
  {
    title: "Ask follow-up questions",
    text: "Your conversation doesn’t have to end with the first answer. Each follow-up helps her refine the analysis.",
    texture: "suite-distribution",
    lead: "Keep going",
    answer: <FollowUps />,
  },
];

/**
 * Five tips. The example sits beside the list on a computer and under the open
 * tip on a phone. On a tall desktop window the section is pinned, and scrolling
 * moves from one tip to the next. Each answer then plays once.
 */
export function Tips() {
  const id = useId();
  const [{ current, open }, setTip] = useState({ current: 0, open: true });
  const { track, pinned, goTo } = usePinnedRows(tips.length, (row) => {
    if (row !== current) setTip({ current: row, open: true });
  });
  const play = usePlayWhenSeen(pinned, 0, DESKTOP_MOTION);

  const choose = (index: number) => {
    setTip({ current: index, open: index === current ? !open : true });
    goTo(index);
  };

  return (
    <section className="bg-grey-0 py-14 lg:py-20">
      <div ref={track} className="tips">
        <div
          ref={pinned}
          className="wrap lg:flex lg:flex-col lg:tall:sticky lg:tall:top-(--tips-top) lg:tall:h-(--tips-h)"
        >
          <Reveal>
            <RevealItem>
              <Eyebrow className="h-10">How to talk to her</Eyebrow>
            </RevealItem>
            <RevealItem as="h2" className="mt-1 font-display text-s2 font-medium text-grey-8 lg:mt-2 lg:text-h1">
              Five ways to get a better answer.
            </RevealItem>
            <RevealItem as="p" className="mt-2 text-b3 lg:text-b2">
              Say it in plain English. The highlighted words are the details that get you a better answer.
            </RevealItem>
          </Reveal>

          <div className="relative mt-4 lg:mt-8 lg:flex lg:min-h-155.5 lg:flex-1 lg:flex-col lg:justify-center lg:tall:min-h-0">
            {tips.map((tip, index) => {
              const isCurrent = index === current;
              const isOpen = isCurrent && open;
              return (
                <div
                  key={tip.title}
                  className="border-b border-grey-2 last:border-0 lg:w-[calc((100%-4rem)*0.409)]"
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${id}-${index}`}
                      onClick={() => choose(index)}
                      className={`group/tip flex w-full items-center justify-between gap-4 py-4.5 text-left text-b1 font-medium transition-[color,padding] duration-300 ease-out-soft hover:text-grey-8 lg:py-(--tips-row) lg:text-s2 ${
                        isOpen ? "text-grey-8 lg:pb-2" : "text-grey-6"
                      }`}
                    >
                      {tip.title}
                      <Icon
                        name={isOpen ? "minus-24" : "plus-24"}
                        size={24}
                        className="transition-colors group-hover/tip:text-brand-5"
                      />
                    </button>
                  </h3>
                  <div id={`${id}-${index}`}>
                    <div
                      className={`lg:grid lg:transition-[grid-template-rows,visibility] lg:duration-300 lg:ease-out-soft ${
                        isOpen ? "lg:grid-rows-[1fr]" : "max-lg:hidden lg:invisible lg:grid-rows-[0fr]"
                      }`}
                    >
                      <div className="lg:overflow-hidden">
                        <p className="pr-10 pb-5 text-b3 lg:pb-(--tips-row) lg:text-b2">{tip.text}</p>
                      </div>
                    </div>
                    <div
                      data-scene={isCurrent ? play : undefined}
                      className={`relative isolate mb-6 items-center justify-center overflow-hidden rounded-[20px] px-4 py-8 sm:px-14 lg:absolute lg:inset-y-0 lg:right-0 lg:mb-0 lg:flex lg:w-[calc((100%-4rem)*0.591)] lg:px-8 lg:transition-[opacity,visibility] xl:px-14 ${
                        isOpen ? "flex" : "max-lg:hidden"
                      } ${
                        // The new example fades in on top; the last one goes once it is covered.
                        isCurrent
                          ? "lg:z-10 lg:duration-300"
                          : "lg:invisible lg:opacity-0 lg:delay-300 lg:duration-0"
                      }`}
                    >
                      <Texture
                        name={tip.texture}
                        sizes="(width >= 80rem) 700px, (width >= 64rem) 55vw, 92vw"
                      />
                      <div className="w-full rounded-2xl bg-white p-5 lg:p-7">
                        <p className="text-b3 text-grey-6 lg:text-b2">{tip.lead}</p>
                        {tip.question ? (
                          <>
                            <p className="mt-3 text-b2 text-grey-8 lg:text-b1">
                              <Marked>{tip.question}</Marked>
                            </p>
                            <div className="mt-8 border-t border-grey-2 pt-5 lg:mt-(--tips-gap)">
                              {tip.answer}
                            </div>
                          </>
                        ) : (
                          <div className="mt-5">{tip.answer}</div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
