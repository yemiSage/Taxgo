import { Reveal, RevealItem } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { links } from "@/lib/links";
import { SuiteShowcase } from "./suite-showcase";

/**
 * On a desktop the title and the picture are pinned while the text scrolls.
 * The title sits in an invisible box that reaches down to the bottom of the
 * pinned picture (`--pin`), so the two let go of the page at the same moment.
 */
export function Suite() {
  return (
    <section className="suite relative pb-16 lg:pb-40">
      <div className="z-20 text-center lg:pointer-events-none lg:tall:sticky lg:tall:top-0 lg:tall:h-(--pin)">
        <Reveal className="bg-white pt-14 lg:pointer-events-auto lg:h-45 lg:pt-21">
          <RevealItem as="p" className="text-b3 font-bold text-brand-7 uppercase">
            Our products
          </RevealItem>
          <RevealItem as="h2" className="mt-3 font-display text-s2 font-semibold text-grey-8 lg:text-h3">
            The Tax GO Suite
          </RevealItem>
        </Reveal>
      </div>

      <div className="wrap lg:tall:-mt-[calc(var(--pin)-180px)]">
        <Reveal delay={0.15} className="mx-auto flex max-w-168 flex-col items-center text-center">
          <RevealItem as="p" className="mt-3 text-b3 text-[#2b302c] lg:mt-0 lg:text-b2">
            One app for each job, all on the same books. Start with the one you need; add the others from the
            Marketplace when you grow, to the same company or as a separate one.
          </RevealItem>
          <RevealItem className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:justify-center lg:mt-4">
            <ButtonLink href={links.suite} look="dark">
              See the whole Tax GO Suite
            </ButtonLink>
            <ButtonLink href={links.pricing} look="outline">
              See prices for your country
            </ButtonLink>
          </RevealItem>
        </Reveal>

        <SuiteShowcase />
      </div>
    </section>
  );
}
