import type { CSSProperties } from "react";
import { RiseWords } from "@/components/motion/rise-words";
import { Eyebrow } from "@/components/ui/eyebrow";
import { GuideSearch } from "./guide-search";

const enter = (order: number) => ({ "--enter": order }) as CSSProperties;

/** The green hero with the search. Its results open over the section below. */
export function HelpHero() {
  return (
    <section className="relative isolate z-20 bg-brand-wash">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="enter-settle absolute inset-0 bg-[url(/images/hero/silk-mobile.webp)] bg-size-[100%_100%] lg:bg-[url(/images/hero/silk-help.webp)] lg:bg-cover lg:bg-center" />
        <div className="absolute inset-0 bg-[url(/images/hero/dots.webp)] bg-size-[793px_614px] bg-top bg-no-repeat opacity-3 lg:bg-size-[1321px_1024px]" />
      </div>

      <div className="wrap flex flex-col items-center py-12 text-center lg:pt-25.5 lg:pb-27.5">
        <Eyebrow className="enter max-lg:before:size-2.5 lg:h-10 lg:text-b2">Help Center</Eyebrow>
        {/* The design greets a person by name. This site has no sign-in, so it cannot know the name. */}
        <h1 className="mt-5 font-display text-hero-sm font-bold text-grey-8 md:text-[3.25rem] lg:mt-6">
          <RiseWords>Hi, how can we help?</RiseWords>
        </h1>
        <p style={enter(4)} className="enter mt-4 text-b3 lg:text-b2">
          Search the guides, or find them by topic and app.
        </p>
        <div style={enter(5)} className="enter mt-6 w-full lg:mt-10">
          <GuideSearch />
        </div>
      </div>
    </section>
  );
}
