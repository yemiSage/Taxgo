import type { CSSProperties, ReactNode } from "react";
import { RiseWords } from "@/components/motion/rise-words";
import { Eyebrow } from "@/components/ui/eyebrow";

const enter = (order: number) => ({ "--enter": order }) as CSSProperties;

/** The green hero used on every page except Home. Its contents ease in once, as the page opens. */
export function PageHero({
  label,
  title,
  mobileTitle = "max-w-78",
  titleWidth = "lg:max-w-158",
  children,
  action,
}: {
  label: string;
  title: string;
  mobileTitle?: string;
  titleWidth?: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-wash lg:min-h-130.25">
      <div className="enter-settle absolute inset-0 -z-10 bg-[url(/images/hero/silk-mobile.webp)] bg-size-[100%_100%] lg:bg-[url(/images/hero/silk-desktop.webp)] lg:bg-cover lg:bg-top" />
      <div className="absolute inset-0 -z-10 bg-[url(/images/hero/dots.webp)] bg-size-[793px_614px] bg-top bg-no-repeat opacity-3 lg:bg-size-[1321px_1024px]" />
      <div
        className={`wrap flex flex-col items-center py-16 text-center lg:pb-21 ${action ? "lg:pt-23.25" : "lg:pt-31.25"}`}
      >
        <Eyebrow className="enter mb-5 max-lg:hidden lg:mb-8">{label}</Eyebrow>
        <h1
          className={`font-display text-hero-sm font-bold text-grey-8 md:max-w-158 md:text-[3.5rem] lg:text-hero ${mobileTitle} ${titleWidth}`}
        >
          <RiseWords>{title}</RiseWords>
        </h1>
        <div
          style={enter(4)}
          className={`enter mt-5 max-w-88 text-b3 md:max-w-158 lg:mt-6 lg:text-b2 ${titleWidth}`}
        >
          {children}
        </div>
        {action && (
          <div style={enter(5)} className="enter mt-5 flex h-10 items-center lg:mt-6">
            {action}
          </div>
        )}
      </div>
    </section>
  );
}
