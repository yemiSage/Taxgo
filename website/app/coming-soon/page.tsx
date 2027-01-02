import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { RiseWords } from "@/components/motion/rise-words";
import { ButtonLink } from "@/components/ui/button";
import { links } from "@/lib/links";

export const metadata: Metadata = {
  title: "Coming soon",
  description: "This page of the Tax GO site is still being built.",
  robots: { index: false },
};

const enter = (order: number) => ({ "--enter": order }) as CSSProperties;

export default function ComingSoonPage() {
  return (
    <main id="main" className="flex flex-1 flex-col items-center justify-center px-5 pt-10 pb-24 text-center">
      <h1 className="font-display text-hero-sm font-bold text-grey-8 max-md:text-[2rem] md:text-[3rem] lg:text-[3.75rem]">
        <RiseWords>Coming soon</RiseWords>
      </h1>
      <p style={enter(2)} className="enter mt-5 text-b3 lg:mt-6 lg:text-b2">
        We are still working on this page.
      </p>
      <div style={enter(3)} className="enter mt-5 lg:mt-6">
        <ButtonLink href={links.home} look="ghost" arrow="back">
          Go back home
        </ButtonLink>
      </div>
    </main>
  );
}
