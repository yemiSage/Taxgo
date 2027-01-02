import type { CSSProperties } from "react";
import { RiseWords } from "@/components/motion/rise-words";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { links } from "@/lib/links";
import { HeroScreen } from "./hero-screen";
import { PixelScatter } from "./pixel-scatter";

/** The contents ease in one after another as the page opens (`.enter` in globals.css). */
const enter = (order: number) => ({ "--enter": order }) as CSSProperties;

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden lg:border-b-2 lg:border-grey-1">
      <div className="absolute inset-0 -z-10 bg-[url(/images/hero/pixel-scatter.png)] bg-cover bg-center opacity-25 [image-rendering:pixelated]">
        <PixelScatter />
      </div>
      <div className="absolute inset-0 -z-10 bg-[url(/images/hero/dots.webp)] bg-size-[793px_614px] bg-top bg-no-repeat opacity-5 lg:bg-size-[1321px_1024px]" />

      <div className="wrap flex flex-col items-center pt-14 text-center lg:pt-21.75">
        <h1 className="max-w-70 font-display text-hero-sm font-bold text-wrap text-grey-8 md:max-w-158 md:text-[3.5rem] lg:text-hero">
          <RiseWords>{"Your books, done by\u00a0asking."}</RiseWords>
        </h1>
        <p style={enter(3)} className="enter mt-5 text-b3 text-grey-7 md:max-w-158 lg:mt-6 lg:text-b2">
          Tax GO is a suite of apps for invoicing, accounting, payroll, stock and more, all on the same books.
          Start with the one you need and add the rest as you grow. Tell Preston, the AI assistant, what
          happened; it prepares the entry and you confirm it.
        </p>
        <div
          style={enter(4)}
          className="enter mt-7 flex w-full max-w-88 gap-3 lg:mt-6 lg:w-auto lg:max-w-none"
        >
          <ButtonLink href={links.register} arrow className="flex-1 lg:w-40 lg:flex-none">
            Get started
          </ButtonLink>
          <ButtonLink href={links.pricing} look="outline" className="flex-1 lg:w-40 lg:flex-none">
            See prices
          </ButtonLink>
        </div>
        <p
          style={enter(5)}
          className="enter mt-4 flex items-start gap-1 text-left text-cap text-grey-7 max-sm:tracking-[-0.035em] sm:gap-1.5 sm:text-b3 lg:mt-3"
        >
          <Icon
            name="tick-circle"
            size={14}
            className="mt-0.5 size-3 shrink-0 text-brand-5 sm:mt-0.75 sm:size-3.5"
          />
          <span>7 days to try the package you choose. No credit card needed.</span>
        </p>

        <div style={enter(6)} className="enter flex w-full justify-center">
          <HeroScreen />
        </div>
      </div>
    </section>
  );
}
