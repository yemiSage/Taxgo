import type { Metadata } from "next";
import { FeatureCard } from "@/components/features/feature-card";
import { FeatureTabs } from "@/components/features/feature-tabs";
import { SectionFade } from "@/components/motion/section-fade";
import { ClosingBanner } from "@/components/site/closing-banner";
import { Faq } from "@/components/site/faq";
import { PageHero } from "@/components/site/page-hero";
import { featureFaqs } from "@/lib/faqs";
import { featureGroups } from "@/lib/features";

export const metadata: Metadata = {
  title: "Features",
  description:
    "32 features across accounting, selling, stock, people and the AI assistant. See what each one does.",
};

const tabs = featureGroups.map(({ id, title }) => ({ id, title }));

export default function FeaturesPage() {
  return (
    <>
      <PageHero label="Features" title="Everything it does, one page each.">
        32 features across accounting, selling, stock, people and the AI assistant. Open any of them to see
        what it does, a day in its life and which packages include it.
      </PageHero>

      <div>
        <FeatureTabs groups={tabs} />
        <div className="wrap space-y-10 pt-5 lg:pt-11 lg:pb-15">
          {featureGroups.map((group) => (
            <section
              key={group.id}
              id={group.id}
              aria-labelledby={`${group.id}-title`}
              className="scroll-mt-36 lg:scroll-mt-40"
            >
              <div className="flex items-center gap-3 px-2 after:h-px after:flex-1 after:bg-grey-2">
                <h2 id={`${group.id}-title`} className="text-b3 font-medium text-brand-7">
                  {group.title}
                </h2>
              </div>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-5">
                {group.features.map((feature, index) => (
                  <FeatureCard key={feature.slug} feature={feature} column={index % 3} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <Faq
        title="Feature questions"
        intro="Answers about what it does and how it fits your business."
        help="We can help you pick the right features."
        items={featureFaqs}
      />
      <ClosingBanner />
      <SectionFade />
    </>
  );
}
