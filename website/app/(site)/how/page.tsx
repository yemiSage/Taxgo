import type { Metadata } from "next";
import { Formula } from "@/components/how/formula";
import { RevealText } from "@/components/how/reveal-text";
import { HowSteps } from "@/components/how/steps";
import { Tips } from "@/components/how/tips";
import { SectionFade } from "@/components/motion/section-fade";
import { ClosingBanner } from "@/components/site/closing-banner";
import { PageHero } from "@/components/site/page-hero";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Ask Tax GO in plain English. She reads your records, does the work and brings you the decisions.",
};

export default function HowPage() {
  return (
    <>
      <PageHero
        label="How it works"
        title="You ask. She understands. She analyses. She delivers."
        mobileTitle="max-md:w-[calc(100%+1rem)] max-md:max-w-96 max-md:text-[clamp(2rem,9.35vw,2.25rem)]"
        titleWidth="lg:max-w-219"
      >
        Tax GO is more than accounting software. She is your intelligent AI business assistant, built to
        understand your business, analyze your financial information, automate routine work and help you make
        better decisions.
      </PageHero>

      <section className="wrap pt-12 lg:py-15">
        <RevealText className="mx-auto max-w-255.5 text-center text-b2 leading-7 tracking-[0.02em] text-brand-9 lg:text-s1 lg:leading-12.5">
          The quality of your answer depends on the quality of your question. Just like speaking to a
          professional accountant or CFO, the more specific and detailed your question, the more relevant,
          accurate and useful her response can be. Tax GO uses the information in your business system,
          together with the instructions you give her, to deliver meaningful insight.
        </RevealText>
      </section>

      <HowSteps />
      <Tips />
      <Formula />
      <ClosingBanner />
      <SectionFade />
    </>
  );
}
