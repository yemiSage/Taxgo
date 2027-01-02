import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SectionFade } from "@/components/motion/section-fade";
import { ClosingBanner } from "@/components/site/closing-banner";
import { Faq } from "@/components/site/faq";
import { CountryGuide } from "@/components/tax/country-guide";
import { TaxCalculator } from "@/components/tax/tax-calculator";
import { TaxHero } from "@/components/tax/tax-hero";
import { TrySale } from "@/components/tax/try-sale";
import { UsMap } from "@/components/tax/us-map";
import { UsPoints } from "@/components/tax/us-points";
import { taxFaqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Global tax coverage",
  description:
    "Standard VAT, GST and sales tax rates in 77 countries and every US state, with a calculator for the tax on your sale.",
};

function Source({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-grey-8 underline underline-offset-2 transition-colors hover:text-brand-5"
    >
      {children}
    </a>
  );
}

export default function TaxCoveragePage() {
  return (
    <>
      <TaxHero />

      <CountryGuide>
        <p>
          Standard rates, for reference. Rates change, and exemptions and local taxes may apply. E-invoicing
          systems are listed for reference only: Tax GO does not submit to them.
        </p>
        <p>
          Official EU sources, November 2026:{" "}
          <Source href="https://taxation-customs.ec.europa.eu/taxation/vat/vat-rates_en">
            European Commission
          </Source>{" "}
          and{" "}
          <Source href="https://europa.eu/youreurope/business/taxation/vat/vat-rules-rates/index_en.htm">
            Your Europe
          </Source>
          .
        </p>
      </CountryGuide>

      <UsMap>
        <p>
          Rates as of January 1, 2026. Averages are not the rate for a single invoice. Alaska’s tax is local
          only. California’s 7.25% includes a county share. Hawaii charges a general excise tax and New Mexico
          a gross receipts tax.
        </p>
        <p>
          Official source:{" "}
          <Source href="https://www.streamlinedsalestax.org/">Streamlined Sales Tax Governing Board</Source>.
        </p>
      </UsMap>

      <UsPoints />
      <TrySale />
      <TaxCalculator />
      <Faq
        title="Tax questions"
        intro="About rates, invoices and filing."
        help="Ask us about your country."
        items={taxFaqs}
      />
      <ClosingBanner />
      <SectionFade />
    </>
  );
}
