import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { Texture } from "@/components/ui/texture";
import { links } from "@/lib/links";
import { productGroups, resourceGroups, solutionGroups } from "@/lib/nav";

type MenuProps = { onNavigate: () => void };

/** An introduction over the pale column on the left (drawn by `MenuPanel`), links on the right. */
function MenuFrame({
  height,
  aside,
  children,
}: {
  height: string;
  aside: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={`mx-auto grid w-full max-w-360 grid-cols-[35.28%_minmax(0,1fr)] ${height}`}>
      <div className="flex flex-col justify-center pr-8 pl-10 xl:pr-10 xl:pl-24">
        {aside}
      </div>
      {children}
    </div>
  );
}

function TextLink({ href, onNavigate, children }: MenuProps & { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="group/link inline-flex items-center gap-1 text-cap font-semibold text-brand-5 transition-colors hover:text-brand-7"
    >
      {children}
      <Icon
        name="arrow-right"
        size={16}
        className="transition-transform duration-200 group-hover/link:translate-x-1"
      />
    </Link>
  );
}

export function ProductsMenu({ onNavigate }: MenuProps) {
  return (
    <MenuFrame
      height="min-h-[418px]"
      aside={
        <>
          <Image
            src="/images/menu/all-in-one-app.webp"
            alt=""
            width={256}
            height={216}
            className="rounded-xl border-[0.5px] border-grey-3"
          />
          <p className="mt-5 text-b3 font-medium text-grey-8">All in one app</p>
          <p className="mt-1 mb-3 max-w-95 text-cap text-grey-6">
            The whole business in one system, with an AI assistant that helps run it. Enter something once and
            every team can use it.
          </p>
          <TextLink href={links.suite} onNavigate={onNavigate}>
            Try Tax GO Suite
          </TextLink>
        </>
      }
    >
      <div className="grid grid-cols-3 gap-6 px-8 py-8 xl:gap-x-14">
        {productGroups.map((group) => (
          <div key={group.title}>
            <p
              className="text-cap leading-6 font-medium text-brand-5 uppercase"
            >
              {group.title}</p>
            <ul className="mt-3 space-y-3.5">
              {group.items.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className="group/item -mx-2 flex items-center gap-3 rounded-xl px-2 py-1.5 transition-colors hover:bg-brand-wash"
                  >
                    <span className="grid size-8.5 shrink-0 place-items-center rounded-[5px] border border-grey-2 bg-white text-brand-5 transition-colors duration-200 group-hover/item:border-brand-5 group-hover/item:bg-brand-5 group-hover/item:text-white">
                      <Icon name={item.icon} />
                    </span>
                    <span>
                      <span className="block text-b3 font-medium text-grey-7">{item.name}</span>
                      <span className="block text-cap text-grey-6">{item.summary}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </MenuFrame>
  );
}

export function SolutionsMenu({ onNavigate }: MenuProps) {
  return (
    <MenuFrame
      height="min-h-[483px]"
      aside={
        <>
          <p className="max-w-80 text-s1 font-medium text-grey-8">We are made for how you work</p>
          <p className="mt-1 mb-3 max-w-80 text-cap text-grey-6">
            Pick your size or your industry and start with one app. Every app runs on the same books, so you
            can add the rest later.
          </p>
          <TextLink href={links.register} onNavigate={onNavigate}>
            Get started
          </TextLink>
        </>
      }
    >
      <div className="flex flex-col justify-center gap-5 px-8 py-8 xl:px-10">
        {solutionGroups.map((group) => (
          <div key={group.title}>
            <p
              className="flex items-center gap-3 text-b3 font-medium text-brand-7 after:h-px after:flex-1 after:bg-grey-2"
            >
              {group.title}
            </p>
            <ul className="mt-4 grid grid-cols-3 gap-5">
              {group.items.map((item) => (
                <li key={item.title}>
                  <Link href={item.href} onClick={onNavigate} className="group/item block">
                    <span className="relative block h-22.5 overflow-hidden rounded-[10px] bg-brand-1">
                      <Image
                        src={item.photo}
                        alt=""
                        fill
                        sizes="280px"
                        className="object-cover transition-transform duration-500 ease-out-soft group-hover/item:scale-105"
                        style={{ objectPosition: item.position }}
                      />
                      <span className="absolute bottom-3 left-1/2 grid size-8 -translate-x-1/2 translate-y-14 place-items-center rounded-full bg-brand-7 text-white transition-transform duration-300 ease-out-soft group-hover/item:translate-y-0 group-focus-visible/item:translate-y-0">
                        <Icon name="arrow-right" size={16} />
                      </span>
                    </span>
                    <span className="mt-3 block px-1 text-b3 font-medium text-grey-8">{item.title}</span>
                    <span className="mt-1 block min-h-8 px-1 text-cap text-grey-6">{item.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </MenuFrame>
  );
}

export function ResourcesMenu({ onNavigate }: MenuProps) {
  return (
    <MenuFrame
      height="min-h-[483px]"
      aside={
        <Link
          href={links.help}
          onClick={onNavigate}
          className="group/help block w-full max-w-87 overflow-hidden rounded-2xl bg-brand-1"
        >
          <span className="relative isolate flex aspect-[347/225] items-center justify-center">
            <Texture name="0c0c2bcb" sizes="347px" />
            <Image src="/images/menu/help-center.svg" alt="" width={296} height={183} className="w-[85.3%]" />
          </span>
          <span className="flex h-13.75 items-center justify-between px-5 text-b2 text-grey-9">
            Open the Help Center
            <Icon
              name="arrow-right"
              className="transition-transform duration-200 group-hover/help:translate-x-1"
            />
          </span>
        </Link>
      }
    >
      <div className="grid grid-cols-3 content-start gap-x-6 px-8 py-8 xl:gap-x-14">
        {resourceGroups.map((group) => (
          <div key={group.title}>
            <p className="pl-3 text-b3 font-semibold text-brand-7">
              {group.title}</p>
            <ul className="mt-2 space-y-1">
              {group.items.map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className="group/item flex min-h-15 items-center gap-3 rounded-xl py-2.5 pr-1 pl-3 transition-colors hover:bg-brand-wash"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-[10px] border border-grey-2 bg-white text-brand-5 transition-colors duration-200 group-hover/item:border-brand-5 group-hover/item:bg-brand-5 group-hover/item:text-white">
                      <Icon name={item.icon} />
                    </span>
                    <span>
                      <span className="block text-b3 font-medium text-grey-8">{item.title}</span>
                      <span className="block text-cap text-grey-6">{item.text}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </MenuFrame>
  );
}
