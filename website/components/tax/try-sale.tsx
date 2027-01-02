"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { rateText, taxCountry } from "@/lib/tax-countries";
import { money, taxOnSale } from "@/lib/tax-sum";
import { CountryMenu } from "./country-menu";

const AMOUNT = 1000;
const options = ["ng", "gb", "in", "au"].map(taxCountry);

/** A number with a band of colour behind its lower half, like a highlighter. */
function Figure({ look, children }: { look: string; children: ReactNode }) {
  return (
    <span className="relative isolate">
      <span aria-hidden="true" className={`absolute inset-x-0 bottom-[0.06em] -z-10 h-[0.36em] ${look}`} />
      {children}
    </span>
  );
}

/** A photo of a sale, with a sentence that works out the tax in the chosen country. */
export function TrySale() {
  const [code, setCode] = useState("ng");
  const country = taxCountry(code);
  const sale = taxOnSale(AMOUNT, Number(country.rate));

  return (
    <section
      aria-labelledby="try-sale-title"
      className="relative isolate flex min-h-170 items-end overflow-hidden bg-brand-9 lg:mt-10 lg:min-h-190"
    >
      <Image
        src="/images/photos/fabric-shop.webp"
        alt="A shop owner folding printed fabric for a customer"
        fill
        sizes="(width >= 64rem) 100vw, 310vw"
        className="-z-10 object-cover object-[72%_50%] lg:object-center"
      />
      <div className="wrap py-8 lg:py-20">
        <Reveal className="flex flex-col items-start gap-1.5 font-display text-s2 font-medium text-grey-8 max-[24rem]:text-b1 lg:gap-2 lg:text-h1">
          <RevealItem
            as="h2"
            id="try-sale-title"
            className="flex items-center gap-2 rounded-lg bg-white py-1.5 pr-3.5 pl-3 font-sans text-b3 font-medium text-brand-5 uppercase before:size-2.5 before:rounded-full before:bg-brand-5 lg:rounded-[10px] lg:py-2 lg:pr-4 lg:text-b2 lg:before:size-3"
          >
            Try a sale
          </RevealItem>

          <RevealItem className="relative z-10 flex flex-col items-start gap-1.5 lg:flex-row lg:items-center lg:gap-3.5 lg:rounded-[14px] lg:bg-white lg:p-2 lg:pl-6">
            <p className="rounded-[10px] bg-white px-3 py-1.5 whitespace-nowrap lg:p-0">
              Sell for <Figure look="bg-yellow-1">{money(AMOUNT, 0)}</Figure> in
            </p>
            <CountryMenu
              label="Country"
              value={code}
              options={options}
              onChange={setCode}
              button="h-11 gap-2.5 rounded-[10px] bg-white px-3 whitespace-nowrap hover:bg-grey-1 lg:h-16.5 lg:gap-3.5 lg:rounded-lg lg:border lg:border-grey-3 lg:bg-grey-1 lg:px-4 lg:hover:border-grey-4"
              flag="h-5 w-7 rounded-[3.5px] lg:h-8.5 lg:w-12 lg:rounded-md"
              menu="min-w-65 text-b1 font-normal max-lg:top-auto max-lg:bottom-full max-lg:mb-1.5 lg:min-w-70"
            />
          </RevealItem>

          <div aria-live="polite" className="flex flex-col items-start gap-1.5 lg:gap-2">
            <RevealItem
              as="p"
              className="rounded-[10px] bg-white px-3 py-1.5 whitespace-nowrap lg:rounded-[14px] lg:px-6 lg:py-3"
            >
              Tax GO adds <Figure look="bg-warm-2">{money(sale.tax, 0)}</Figure> {country.tax} at{" "}
              {rateText(country.rate)}.
            </RevealItem>
            <RevealItem
              as="p"
              className="rounded-[10px] bg-brand-7 px-3 py-1.5 whitespace-nowrap text-white lg:rounded-[14px] lg:px-6 lg:py-3"
            >
              Your customer pays {money(sale.total, 0)}.
            </RevealItem>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
