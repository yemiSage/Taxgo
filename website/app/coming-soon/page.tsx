import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { links } from "@/lib/links";

export const metadata: Metadata = {
  title: "Coming soon",
  description: "This page of the Tax GO site is still being built.",
  robots: { index: false },
};

export default function ComingSoonPage() {
  return (
    <main id="main" className="flex flex-1 flex-col items-center justify-center px-5 pt-10 pb-24 text-center">
      <h1 className="font-display text-hero-sm font-bold text-grey-8 max-md:text-[2rem] md:text-[3rem] lg:text-[3.75rem]">
        Coming soon
      </h1>
      <p className="mt-5 text-b3 lg:mt-6 lg:text-b2">We are still working on this page.</p>
      <ButtonLink href={links.home} look="ghost" className="mt-5 lg:mt-6">
        <Icon
          name="arrow-right"
          size={20}
          className="rotate-180 transition-transform duration-200 group-hover/button:-translate-x-1"
        />
        Go back home
      </ButtonLink>
    </main>
  );
}
