import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { Icon } from "@/components/ui/icon";
import { specialists } from "@/lib/accountants";
import { Scene } from "./scene";
import { scenes } from "./specialist-scenes";

export function Specialists() {
  return (
    <section aria-labelledby="specialists" className="wrap py-14 lg:py-20">
      <SectionHeading
        id="specialists"
        label="What you get"
        title="What your accountant can help with"
        centred
      />
      <ul className="mt-8 space-y-5 lg:mt-10 lg:space-y-8">
        {specialists.map(({ id, tag, tagLook, ground, title, text, services }, index) => {
          const { label, Art } = scenes[id];
          const flip = index % 2 === 1;

          return (
            <Reveal
              as="li"
              solo
              key={id}
              className={`group/card grid grid-cols-1 rounded-[28px] border border-grey-2 p-2 transition-colors duration-300 hover:border-brand-2 lg:rounded-[40px] ${
                flip ? "lg:grid-cols-[694fr_536fr]" : "lg:grid-cols-[536fr_694fr]"
              }`}
            >
              <div
                className={`relative isolate flex h-88 items-center justify-center overflow-hidden rounded-[20px] lg:h-auto lg:min-h-130 ${ground} ${
                  flip ? "lg:order-last lg:rounded-l-xl lg:rounded-r-[32px]" : "lg:rounded-l-[32px] lg:rounded-r-xl"
                }`}
              >
                <div
                  style={{ backgroundImage: `url(/images/lines/${id}.svg)` }}
                  className="absolute inset-0 -z-10 bg-cover bg-center transition-[scale] duration-700 ease-out-soft group-hover/card:scale-106"
                />
                <Scene label={label} wait={150}>
                  <Art />
                </Scene>
              </div>

              <div className="flex flex-col items-start px-3 pt-5 pb-4 lg:p-10 xl:px-14">
                <p className={`rounded-full px-3 py-1.25 text-b3 font-medium ${tagLook}`}>{tag}</p>
                <h3 className="mt-4 font-display text-b1 font-medium text-grey-8 lg:mt-5 lg:text-s1 xl:text-h4">
                  {title}
                </h3>
                <p className="mt-2 text-b3 lg:mt-3 lg:text-b2">{text}</p>
                <p className="mt-5 text-b3 text-grey-6 lg:mt-auto lg:pt-8">What you get</p>
                <ul className="mt-3 space-y-3 lg:flex lg:flex-wrap lg:gap-2 lg:space-y-0">
                  {services.map(({ label, icon }) => (
                    <li
                      key={label}
                      className="flex items-center gap-2.5 text-b3 text-grey-8 lg:gap-2 lg:rounded-full lg:border lg:border-grey-2 lg:py-2 lg:pr-4 lg:pl-3 lg:font-medium"
                    >
                      <Icon name={icon} className="text-grey-7" />
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
