import Link from "next/link";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { Arrow } from "@/components/ui/arrow";
import { Icon } from "@/components/ui/icon";
import { helpTopics, type HelpTopic } from "@/lib/help";
import { links } from "@/lib/links";

const contact: HelpTopic = {
  title: "Contact us",
  text: "Chat, call or send an email",
  icon: "sms-bulk",
  tile: "bg-brand-0 text-brand-9",
  href: links.contact,
};

export function Topics() {
  return (
    <section aria-labelledby="topics" className="wrap py-14 lg:py-20">
      <SectionHeading id="topics" label="Topics" title="Find it by topic" />
      <Reveal as="ul" gap={0.06} className="mt-6 grid gap-2 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-4">
        {helpTopics.map((topic) => (
          <TopicCard key={topic.title} topic={topic} />
        ))}
        <TopicCard topic={contact} dark />
      </Reveal>
    </section>
  );
}

/** A row on a phone and a card on a desktop. The dark one has contour lines behind it. */
function TopicCard({ topic, dark = false }: { topic: HelpTopic; dark?: boolean }) {
  return (
    <RevealItem
      as="li"
      className={`group arrow-host relative isolate flex items-center gap-3 overflow-hidden rounded-2xl p-4 transition-colors duration-300 lg:min-h-60 lg:flex-col lg:items-stretch lg:justify-between lg:gap-7 lg:rounded-[20px] lg:p-6 ${
        dark ? "bg-brand-9 hover:bg-brand-8" : "bg-grey-0 hover:bg-grey-1"
      }`}
    >
      {dark && (
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[url(/images/help/contours-phone.svg)] bg-cover bg-right-top lg:bg-[url(/images/help/contours.svg)]"
        />
      )}
      <span
        aria-hidden="true"
        className={`grid size-12 shrink-0 place-items-center rounded-[14px] lg:size-14 lg:rounded-2xl ${topic.tile}`}
      >
        <Icon name={topic.icon} size={28} className="max-lg:size-6" />
      </span>
      <div className="min-w-0 flex-1 lg:flex-none">
        <h3 className={`text-b2 font-medium lg:text-b1 ${dark ? "text-white" : "text-grey-8"}`}>
          <Link
            href={topic.href}
            className="outline-none after:absolute after:inset-0 after:rounded-[inherit] focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-brand-5"
          >
            {topic.title}
          </Link>
        </h3>
        <p className={`mt-1 text-b3 lg:mt-2 lg:min-h-12 lg:text-b2 ${dark ? "text-brand-1" : ""}`}>{topic.text}</p>
      </div>
      <span
        className={`grid shrink-0 place-items-center transition-colors duration-300 lg:absolute lg:top-6 lg:right-6 lg:size-10 lg:rounded-full lg:border ${
          dark
            ? "text-white lg:border-brand-5 lg:bg-brand-7 lg:group-hover:border-white lg:group-hover:bg-white lg:group-hover:text-brand-9"
            : "text-grey-8 lg:border-grey-2 lg:group-hover:border-brand-5 lg:group-hover:bg-brand-5 lg:group-hover:text-white"
        }`}
      >
        <Arrow />
      </span>
    </RevealItem>
  );
}
