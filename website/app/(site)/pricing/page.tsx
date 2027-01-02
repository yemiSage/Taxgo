import type { Metadata } from "next";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { SectionFade } from "@/components/motion/section-fade";
import { PricingExplorer } from "@/components/pricing/pricing-explorer";
import { SingleApps } from "@/components/pricing/single-apps";
import { ClosingBanner } from "@/components/site/closing-banner";
import { Faq } from "@/components/site/faq";
import { PageHero } from "@/components/site/page-hero";
import { CountrySelect } from "@/components/site/region-select";
import { ButtonLink } from "@/components/ui/button";
import { pricingFaqs } from "@/lib/faqs";
import { links } from "@/lib/links";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "See what Tax GO costs in your currency: one price for each company, with 5 users included, billed monthly or yearly.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        label="Pricing"
        title="Pick a package. Pay in your currency."
        action={
          <CountrySelect
            globe
            className="text-b3 font-medium text-brand-8 lg:text-b2"
          />
        }
      >
        Pick a package and your country, and see exactly what Tax GO costs there, per company, with users
        included, billed monthly or annually. 84 countries, priced locally.
      </PageHero>

      <PricingExplorer />
      <SingleApps />

      <section className="py-14 lg:py-20">
        <Reveal className="wrap flex flex-col gap-5 lg:min-h-26 lg:flex-row lg:items-center lg:justify-between">
          <RevealItem>
            <h2 className="text-b1 font-semibold text-grey-8 lg:text-s1">TG Micro Accounting Plus</h2>
            <p className="mt-2 text-b3 text-grey-6 lg:text-b2">
              Manage up to 5 companies you own with one subscription and one sign-in.
            </p>
          </RevealItem>
          <RevealItem className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-5">
            <p className="text-b1 font-semibold text-grey-8 lg:text-s2">₦50,000 / year</p>
            <ButtonLink href={links.startMicro} className="lg:w-49">
              Choose Micro Plus
            </ButtonLink>
          </RevealItem>
        </Reveal>
      </section>

      <Faq
        title="Pricing questions"
        intro="Answers about billing, users and switching plans."
        help="Get help choosing a plan for your business."
        items={pricingFaqs}
        tight
      />
      <ClosingBanner />
      <SectionFade />
    </>
  );
}
