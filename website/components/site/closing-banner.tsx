import { ButtonLink } from "@/components/ui/button";
import { links } from "@/lib/links";

export function ClosingBanner() {
  return (
    <section className="wrap pt-14 pb-10 lg:pt-20">
      <div className="cover flex flex-col items-center rounded-[28px] bg-brand-7 bg-[url(/images/banner-phone.webp)] px-6 py-18 text-center text-white lg:min-h-113 lg:justify-center lg:rounded-[40px] lg:bg-[url(/images/banner.webp)]">
        <h2 className="max-w-58 font-display text-s2 font-semibold lg:max-w-none lg:text-h2">
          Stop running the back office. <br className="hidden lg:block" />
          Tell Tax GO.
        </h2>
        <p className="mt-4 max-w-68 text-b3 lg:max-w-120 lg:text-b2">
          From invoices and bills to payroll and stock, hand over the work your team shouldn’t be doing by
          hand.
        </p>
        <ButtonLink href={links.register} look="white" arrow className="mt-8 px-6">
          Get started
        </ButtonLink>
      </div>
    </section>
  );
}
