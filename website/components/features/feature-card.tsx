import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { Texture } from "@/components/ui/texture";
import type { Feature } from "@/lib/features";
import { links } from "@/lib/links";

export function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-xl border border-grey-2 bg-white transition-colors hover:border-grey-3">
      <div className="relative isolate h-43 overflow-hidden px-4 pt-8.75 pb-5.75">
        <Texture name={feature.texture} sizes="(width >= 64rem) 403px, (width >= 40rem) 48vw, 92vw" />
        <div className="relative h-full transition-transform duration-300 ease-out-soft group-hover:scale-106 group-has-focus-visible:scale-106">
          <Image
            src={`/images/features/${feature.art}.svg`}
            alt=""
            fill
            unoptimized
            className="object-contain"
          />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-b2 font-semibold text-grey-7">
          <Link href={links.feature} className="outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-brand-5">
            {feature.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-b3 text-grey-7 sm:min-h-10">{feature.text}</p>
        <span
          aria-hidden="true"
          className="mt-3 flex items-center gap-1 text-[0.8125rem] leading-5 font-medium text-brand-5"
        >
          Read more
          <Icon
            name="arrow-right"
            size={14}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </li>
  );
}
