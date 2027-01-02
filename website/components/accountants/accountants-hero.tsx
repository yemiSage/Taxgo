import type { CSSProperties } from "react";
import { RiseWords } from "@/components/motion/rise-words";
import { Eyebrow } from "@/components/ui/eyebrow";

const enter = (order: number) => ({ "--enter": order }) as CSSProperties;

export function AccountantsHero() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-wash">
      <div className="enter-settle absolute inset-0 -z-10 bg-[url(/images/hero/silk-mobile.webp)] bg-size-[100%_100%] lg:bg-[url(/images/hero/silk-desktop.webp)] lg:bg-cover lg:bg-top" />
      <div className="absolute inset-0 -z-10 bg-[url(/images/hero/dots.webp)] bg-size-[793px_614px] bg-top bg-no-repeat opacity-3 lg:bg-size-[1321px_1024px]" />
      <div className="wrap flex flex-col items-center py-12 text-center lg:min-h-132 lg:pt-21.5">
        <Eyebrow className="enter max-lg:before:size-2.5 lg:h-10 lg:text-b2">Accountants and tax experts</Eyebrow>
        {/* The non-breaking spaces keep "Tax GO." together. */}
        <h1 className="mt-5 font-display text-[min(2rem,8.2vw)] leading-none font-bold tracking-[-0.04em] text-grey-8 md:text-[3.25rem] lg:mt-6">
          <RiseWords>{"Technology from Tax\u00a0GO."}</RiseWords>
          <br />
          <span className="block md:max-w-167">
            <RiseWords from={3}>Professional services from your accountant.</RiseWords>
          </span>
        </h1>
        <p style={enter(4)} className="enter mt-5 max-w-88 text-b3 md:max-w-167 lg:mt-4 lg:text-b2">
          Keep your own accountant, or request an introduction to an independent accounting partner. Tax GO
          provides the technology and training; your accountant provides the professional services.
        </p>
        <p
          style={enter(5)}
          className="enter mt-5 max-w-88 text-b3 font-medium text-grey-8 md:max-w-none lg:mt-6 lg:text-b2 lg:font-semibold"
        >
          Accounting partners are independent firms, not part of Taxgoglobal Corporation.
        </p>
      </div>
    </section>
  );
}
