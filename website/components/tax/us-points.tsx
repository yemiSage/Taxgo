import { Reveal, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { Texture } from "@/components/ui/texture";

const points = [
  { title: "Address", text: "State, county, city and district rates for your customer." },
  { title: "Product", text: "Food, clothing and software each follow their own rules." },
  { title: "Exemptions", text: "Certificates stay on file, and valid ones are applied for you." },
  { title: "New states", text: "See when your sales mean you have to register in another state." },
  { title: "Returns", text: "Reports for each state’s return, with its filing schedule." },
  { title: "Past sales", text: "Old invoices keep the rate that applied on the day." },
];

const rates = [
  { name: "Texas", rate: 6.25, look: "bg-blue-5" },
  { name: "City of Houston", rate: 1, look: "bg-sky-4" },
  { name: "Metro transit", rate: 1, look: "bg-sky-2" },
];

export function UsPoints() {
  return (
    <section className="wrap pt-6 pb-14 lg:py-20">
      <SectionHeading label="US sales tax" title="The right rate for every sale.">
        Tax GO never uses the state average.
      </SectionHeading>

      <div className="mt-8 grid items-center gap-8 lg:mt-12 lg:grid-cols-[600fr_584fr] lg:gap-12 xl:gap-16">
        <Reveal as="ul" gap={0.07}>
          {points.map((point) => (
            <RevealItem
              as="li"
              key={point.title}
              className="border-b border-grey-2 py-4 first:pt-0 last:border-0 last:pb-0 lg:py-5 lg:first:pt-5 lg:last:pb-5 xl:flex xl:items-center xl:gap-6 xl:py-7 xl:first:pt-7 xl:last:pb-7"
            >
              <h3 className="text-b2 font-medium text-grey-8 lg:text-b1 xl:w-28 xl:shrink-0">
                {point.title}
              </h3>
              <p className="mt-1 text-b3 lg:text-b2 xl:mt-0">{point.text}</p>
            </RevealItem>
          ))}
        </Reveal>

        <Reveal
          solo
          delay={0.15}
          className="relative isolate flex items-center justify-center overflow-hidden rounded-[20px] px-5 py-8 lg:min-h-135"
        >
          <Texture name="suite-accounting" sizes="(width >= 80rem) 584px, (width >= 64rem) 46vw, 92vw" />
          <div className="w-full max-w-110 rounded-2xl bg-white p-5 text-b3 lg:p-7 lg:text-b2">
            <h3 className="text-b2 font-medium text-grey-8 lg:text-b1">Sale in Houston, Texas</h3>
            <div aria-hidden="true" className="mt-5 flex h-3 gap-1 lg:mt-6">
              {rates.map(({ name, rate, look }) => (
                <span key={name} style={{ flexGrow: rate }} className={`rounded-sm ${look}`} />
              ))}
            </div>
            <dl className="mt-5 space-y-3.5 lg:mt-6">
              {rates.map(({ name, rate, look }) => (
                <div key={name} className="flex items-center gap-2.5">
                  <span aria-hidden="true" className={`size-2.5 rounded-full ${look}`} />
                  <dt className="flex-1">{name}</dt>
                  <dd className="text-grey-8">{rate}%</dd>
                </div>
              ))}
            </dl>
            <dl className="mt-5 space-y-3.5 border-t border-grey-2 pt-5 font-medium text-grey-8 lg:mt-6">
              <div className="flex justify-between">
                <dt>Rate</dt>
                <dd>8.25%</dd>
              </div>
              <div className="flex justify-between">
                <dt>Tax on $1,000</dt>
                <dd>$82.50</dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
