import type { CSSProperties } from "react";
import { RiseWords } from "@/components/motion/rise-words";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PlaceSearch } from "./place-search";

const enter = (order: number) => ({ "--enter": order }) as CSSProperties;

/** The green hero, set in from the sides on a desktop. The search results open over the section below. */
export function TaxHero() {
  return (
    <section className="relative z-20 lg:px-7.5 lg:pt-5">
      <div className="relative isolate mx-auto max-w-345 px-5 py-12 lg:pt-16.5 lg:pb-16.25">
        <div className="absolute inset-0 -z-10 overflow-hidden bg-brand-wash lg:rounded-[20px]">
          <div className="enter-settle absolute inset-0 bg-[url(/images/hero/silk-mobile.webp)] bg-size-[100%_100%] lg:bg-[url(/images/hero/silk-tax.webp)] lg:bg-cover lg:bg-center" />
          <div className="absolute inset-0 bg-[url(/images/hero/dots.webp)] bg-size-[793px_614px] bg-top bg-no-repeat opacity-3 lg:bg-size-[1321px_1024px]" />
        </div>

        <div className="mx-auto flex max-w-88 flex-col items-center text-center md:max-w-166">
          <Eyebrow className="enter max-lg:before:size-2.5 lg:h-10 lg:text-b2">Global tax coverage</Eyebrow>
          <h1 className="mt-5 font-display text-hero-sm font-bold text-grey-8 md:text-[3.25rem] lg:mt-6">
            <RiseWords>Local rules, built in. Wherever you trade.</RiseWords>
          </h1>
          <p style={enter(4)} className="enter mt-5 text-b3 lg:mt-6 lg:text-b2">
            Tax GO covers the VAT, GST and sales tax rules of 100+ countries across 5 continents, so invoices,
            returns and reports are right for every market you sell in. Below are the standard rates for the
            major markets.
          </p>
          <div style={enter(5)} className="enter w-full">
            <PlaceSearch />
          </div>
        </div>
      </div>
    </section>
  );
}
