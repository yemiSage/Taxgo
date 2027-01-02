import type { ReactNode } from "react";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";

/** The label, title and short text at the top of a section on the tax and help pages. */
export function SectionHeading({
  id,
  label,
  title,
  centred = false,
  children,
}: {
  id?: string;
  label: string;
  title: string;
  centred?: boolean;
  children?: ReactNode;
}) {
  return (
    <Reveal className={centred ? "text-center" : ""}>
      <RevealItem>
        <Eyebrow className={`max-lg:before:size-2.5 lg:h-10 lg:text-b2 ${centred ? "justify-center" : ""}`}>
          {label}
        </Eyebrow>
      </RevealItem>
      <RevealItem as="h2" id={id} className="mt-3 font-display text-s2 font-medium text-grey-8 lg:text-h1">
        {title}
      </RevealItem>
      {children && (
        <RevealItem as="p" className="mt-3 text-b3 lg:text-b2">
          {children}
        </RevealItem>
      )}
    </Reveal>
  );
}
