import type { Metadata } from "next";
import { GuidesByApp } from "@/components/help/guides-by-app";
import { HelpHero } from "@/components/help/help-hero";
import { StartHere } from "@/components/help/start-here";
import { Topics } from "@/components/help/topics";
import { SectionFade } from "@/components/motion/section-fade";
import { ClosingBanner } from "@/components/site/closing-banner";
import { Faq } from "@/components/site/faq";
import { helpFaqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Help Center",
  description: "Search the Tax GO guides, or find them by topic and app. You can also chat with us, call or send an email.",
};

export default function HelpPage() {
  return (
    <>
      <HelpHero />
      <Topics />
      <StartHere />
      <GuidesByApp />
      <Faq
        title="Common questions"
        intro="Answers about support and your data."
        help="Chat with us, call or send an email."
        items={helpFaqs}
        className="lg:pt-31 lg:pb-16"
      />
      <ClosingBanner />
      <SectionFade />
    </>
  );
}
