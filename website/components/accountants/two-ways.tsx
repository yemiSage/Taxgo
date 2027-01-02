import type { ReactNode } from "react";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Texture } from "@/components/ui/texture";
import { links } from "@/lib/links";
import { Face } from "./face";
import { at } from "./play";
import { Scene } from "./scene";

const access = [
  { label: "Books and reports", on: true },
  { label: "Payroll", on: true },
  { label: "Customer messages", on: false },
];

function Access() {
  return (
    <div className="w-72.5 overflow-hidden rounded-[20px] bg-white text-b3 text-grey-8 xl:w-85">
      <div className="flex items-center gap-3 bg-grey-0 p-4">
        <Face name="ngozi" size={48} className="rounded-full" />
        <div>
          <p className="text-b2 font-medium">Ngozi Eze</p>
          <p className="mt-0.5 text-grey-6">Your accountant</p>
        </div>
      </div>
      {access.map(({ label, on }, index) => (
        <p
          key={label}
          className={`flex h-13.25 items-center justify-between border-t border-grey-1 px-5 ${on ? "" : "text-grey-6"}`}
        >
          {label}
          <span className={`relative flex h-6 w-10.5 items-center rounded-full bg-grey-3 p-0.75 ${on ? "justify-end" : ""}`}>
            {on && (
              <span
                data-move="arrive"
                style={at(500 + index * 350, { from: "0 0", duration: 300 })}
                className="scene-part absolute inset-0 rounded-full bg-brand-5"
              />
            )}
            <span
              data-move={on ? "arrive" : undefined}
              style={at(500 + index * 350, { from: "-18px 0", duration: 300, opacity: 1 })}
              className="scene-part relative size-4.5 rounded-full bg-white"
            />
          </span>
        </p>
      ))}
    </div>
  );
}

const partners = [
  { name: "tunde", label: "Tunde Bello", place: "Ikeja, Lagos" },
  { name: "ada", label: "Ada Obi", place: "Yaba, Lagos" },
  { name: "kemi", label: "Kemi Ade", place: "Lekki, Lagos" },
] as const;

function Partners() {
  return (
    <div className="flex gap-2 text-b3 xl:gap-4">
      {partners.map(({ name, label, place }, index) => (
        <div
          key={name}
          data-move="arrive"
          style={at(200 + index * 160, { from: "0 16px", duration: 600 })}
          className="scene-part w-26 rounded-[18px] bg-white p-1.5 pb-3 md:max-lg:w-24 lg:w-30 xl:w-40 xl:rounded-[20px] xl:p-2 xl:pb-3.5"
        >
          <Face name={name} size={160} className="h-28 w-full rounded-xl xl:h-38 xl:rounded-[14px]" />
          <p className="mt-2.5 px-1 font-medium text-grey-8 xl:mt-3 xl:px-1.5 xl:text-b2">{label}</p>
          <p className="px-1 whitespace-nowrap text-grey-6 xl:mt-0.5 xl:px-1.5">{place}</p>
        </div>
      ))}
    </div>
  );
}

const ways: { title: string; text: string; texture: string; label: string; art: ReactNode; action: ReactNode }[] = [
  {
    title: "Keep your own accountant",
    text: "Give them access to your records. They only see what you authorise.",
    texture: "suite-crm",
    label: "Ngozi Eze, your accountant, can see books, reports and payroll, but not customer messages",
    art: <Access />,
    action: <ButtonLink href={links.register}>Invite your accountant</ButtonLink>,
  },
  {
    title: "Meet a partner near you",
    text: "Ask for an introduction to an independent accounting partner. Availability depends on your country.",
    texture: "suite-invoicing",
    label: "Three accounting partners in Lagos: Tunde Bello in Ikeja, Ada Obi in Yaba and Kemi Ade in Lekki",
    art: <Partners />,
    action: (
      <ButtonLink href={links.contact} look="outline">
        Request an introduction
      </ButtonLink>
    ),
  },
];

export function TwoWays() {
  return (
    <section aria-labelledby="two-ways" className="wrap py-14 lg:py-20">
      <SectionHeading id="two-ways" label="Two ways to work" title="Bring your accountant, or meet one" centred />
      <Reveal gap={0.14} className="mt-8 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-6 lg:mt-10">
        {ways.map((way, index) => (
          <RevealItem key={way.title} className="group/way flex flex-col">
            <div className="relative isolate flex h-75 items-center justify-center overflow-hidden rounded-3xl lg:h-100 lg:rounded-[32px]">
              <div className="absolute inset-0 -z-10 transition-[scale] duration-700 ease-out-soft group-hover/way:scale-106">
                <Texture name={way.texture} sizes="(width >= 48rem) 612px, 92vw" />
              </div>
              <Scene label={way.label} wait={index * 250}>
                {way.art}
              </Scene>
            </div>
            <div className="mt-5 px-1 lg:mt-6 lg:px-2">
              <h3 className="text-b1 font-medium text-grey-8 lg:text-s2">{way.title}</h3>
              <p className="mt-2 text-b3 lg:max-w-120 lg:text-b2">{way.text}</p>
            </div>
            <div className="mt-5 flex flex-col md:mt-auto md:items-start md:pt-6 lg:px-2">{way.action}</div>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}
