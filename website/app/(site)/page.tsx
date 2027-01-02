import { Audiences } from "@/components/home/audiences";
import { HomeHero } from "@/components/home/hero";
import { PricingCards } from "@/components/home/pricing-cards";
import { HomeSteps } from "@/components/home/steps";
import { Suite } from "@/components/home/suite";
import { SectionFade } from "@/components/motion/section-fade";
import { ClosingBanner } from "@/components/site/closing-banner";
import { Faq } from "@/components/site/faq";
import { homeFaqs } from "@/lib/faqs";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Suite />
      <HomeSteps />
      <Audiences />
      <PricingCards />
      <Faq
        title="Frequently asked questions"
        intro="New to Tax GO? Here is what people ask before they start."
        items={homeFaqs}
      />
      <ClosingBanner />
      <SectionFade />
    </>
  );
}
