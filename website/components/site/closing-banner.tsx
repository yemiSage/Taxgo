import { Reveal, RevealItem, SettleItem } from "@/components/motion/reveal";
import { RiseWords } from "@/components/motion/rise-words";
import { ButtonLink } from "@/components/ui/button";
import { links } from "@/lib/links";

const usual = {
  title: ["Stop running the back office.", "Tell Tax GO."],
  text: "From invoices and bills to payroll and stock, hand over the work your team shouldn’t be doing by hand.",
};

/** The green banner at the end of every page. A page can bring its own words. */
export function ClosingBanner({ title, text = usual.text }: { title?: [string, string]; text?: string }) {
  const [first, second] = title ?? usual.title;

  return (
    <section className="wrap pt-14 pb-10 lg:pt-20">
      <Reveal
        gap={0.12}
        delay={0.2}
        className="relative isolate flex flex-col items-center overflow-hidden rounded-[28px] bg-brand-7 px-6 py-18 text-center text-white lg:min-h-113 lg:justify-center lg:rounded-[40px]"
      >
        <SettleItem className="cover absolute inset-0 -z-10 bg-[url(/images/banner-phone.webp)] lg:bg-[url(/images/banner.webp)]" />
        <h2
          className={`font-display text-s2 font-semibold lg:max-w-none lg:text-h2 ${title ? "max-w-75" : "max-w-58"}`}
        >
          <RiseWords from={3}>{first}</RiseWords> <br className={title ? "" : "hidden lg:block"} />
          <RiseWords from={3 + first.split(" ").length}>{second}</RiseWords>
        </h2>
        <RevealItem as="p" className="mt-4 max-w-68 text-b3 lg:max-w-120 lg:text-b2">
          {text}
        </RevealItem>
        <RevealItem className="mt-8">
          <ButtonLink href={links.register} look="white" arrow className="px-6">
            Get started
          </ButtonLink>
        </RevealItem>
      </Reveal>
    </section>
  );
}
