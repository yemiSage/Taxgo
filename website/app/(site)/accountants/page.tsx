import type { Metadata } from "next";
import { AccountantsHero } from "@/components/accountants/accountants-hero";
import { FourSteps } from "@/components/accountants/four-steps";
import { GoodToKnow } from "@/components/accountants/good-to-know";
import { Specialists } from "@/components/accountants/specialists";
import { TwoWays } from "@/components/accountants/two-ways";
import { SectionFade } from "@/components/motion/section-fade";
import { ClosingBanner } from "@/components/site/closing-banner";

export const metadata: Metadata = {
  title: "Accountants and tax experts",
  description:
    "Keep your own accountant, or ask for an introduction to an independent accounting partner. They work with you in Tax GO, on the same up-to-date books.",
};

export default function AccountantsPage() {
  return (
    <>
      <AccountantsHero />
      <TwoWays />
      <Specialists />
      <FourSteps />
      <GoodToKnow />
      <ClosingBanner
        title={["Tax GO provides the technology.", "Your accountant provides the service."]}
        text="Give your accountant access to your records, or ask us to introduce you to an independent accounting partner near you."
      />
      <SectionFade />
    </>
  );
}
