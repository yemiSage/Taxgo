"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { buttonClass } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { links } from "@/lib/links";
import { productGroups, resourceGroups, solutionGroups } from "@/lib/nav";

/** One row that opens to show its links. Opening one closes the others. */
function MenuSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details name="mobile-menu" className="disclosure group border-b border-grey-2">
      <summary className="flex h-15 list-none items-center justify-between text-b1 font-medium text-grey-8 transition-colors group-open:text-brand-5 hover:text-brand-5">
        {title}
        <Icon
          name="chevron-down"
          size={18}
          className="transition-transform duration-200 group-open:rotate-180"
        />
      </summary>
      <div className="space-y-5 pt-1 pb-5">{children}</div>
    </details>
  );
}

function GroupTitle({ children }: { children: ReactNode }) {
  return <p className="mb-1 text-b3 font-semibold text-brand-7">{children}</p>;
}

export function MobileMenu({
  id,
  open,
  onNavigate,
}: {
  id: string;
  open: boolean;
  onNavigate: () => void;
}) {
  const pathname = usePathname();

  return (
    <div
      id={id}
      hidden={!open}
      className="absolute inset-x-0 top-full h-[calc(100dvh-60px)] overflow-y-auto overscroll-contain bg-white px-5 pt-2 pb-6 md:px-10 lg:hidden"
    >
      <nav aria-label="Main">
        <MenuSection title="Products">
          {productGroups.map((group) => (
            <div key={group.title}>
              <GroupTitle>{group.title}</GroupTitle>
              <ul className="space-y-1">
                {group.items.map((item) => (
                  <li key={item.slug}>
                    <Link href={item.href} onClick={onNavigate} className="flex items-center gap-3 py-2">
                      <span className="grid size-8.5 shrink-0 place-items-center rounded-[5px] border border-grey-2 text-brand-5">
                        <Icon name={item.icon} />
                      </span>
                      <span>
                        <span className="block text-b2 font-medium text-grey-7">{item.name}</span>
                        <span className="mt-0.5 block text-b3 text-grey-6">{item.summary}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <Link href={links.suite} onClick={onNavigate} className="block rounded-2xl bg-brand-0 p-4 transition-colors hover:bg-brand-1">
            <span className="block text-b2 font-medium text-grey-8">All in one app</span>
            <span className="mt-1 block text-b3 text-grey-6">
              The whole business in one system, with an AI assistant that helps run it. Enter something once
              and every team can use it.
            </span>
            <span className="mt-3 flex items-center gap-1 text-cap font-semibold text-brand-5">
              Try Tax GO Suite
              <Icon name="arrow-right" size={16} />
            </span>
          </Link>
        </MenuSection>

        <MenuSection title="Solutions">
          {solutionGroups.map((group) => (
            <div key={group.title}>
              <GroupTitle>{group.title}</GroupTitle>
              <ul className="space-y-1">
                {group.items.map((item) => (
                  <li key={item.title}>
                    <Link href={item.href} onClick={onNavigate} className="flex items-center gap-3 py-2">
                      <Image
                        src={item.photo}
                        alt=""
                        width={88}
                        height={64}
                        className="h-16 w-22 shrink-0 rounded-[10px] bg-brand-1 object-cover"
                        style={{ objectPosition: item.position }}
                      />
                      <span className="px-1">
                        <span className="block text-b2 font-medium text-grey-8">{item.title}</span>
                        <span className="mt-1 block text-b3 text-grey-6">{item.text}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </MenuSection>

        <MenuSection title="Resources">
          {resourceGroups.map((group) => (
            <div key={group.title}>
              <GroupTitle>{group.title}</GroupTitle>
              <ul className="space-y-1">
                {group.items.map((item) => (
                  <li key={item.title}>
                    <Link href={item.href} onClick={onNavigate} className="flex items-center gap-3 py-2">
                      <span className="grid size-10 shrink-0 place-items-center rounded-[10px] border border-grey-2 text-brand-5">
                        <Icon name={item.icon} />
                      </span>
                      <span>
                        <span className="block text-b2 font-medium text-grey-8">{item.title}</span>
                        <span className="mt-0.5 block text-b3 text-grey-6">{item.text}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <Link
            href={links.help}
            onClick={onNavigate}
            className="flex h-14 items-center justify-between rounded-xl bg-brand-7 px-5 text-b2 font-semibold text-white transition-colors hover:bg-brand-8"
          >
            Open the Help Center
            <Icon name="arrow-right" />
          </Link>
        </MenuSection>

        <Link
          href={links.pricing}
          onClick={onNavigate}
          aria-current={pathname === links.pricing ? "page" : undefined}
          className={`flex h-15 items-center border-b border-grey-2 text-b1 font-medium ${
            pathname === links.pricing ? "text-brand-5" : "text-grey-8"
          }`}
        >
          Pricing
        </Link>
      </nav>

      <div className="mt-6 grid gap-3">
        <Link href={links.register} onClick={onNavigate} className={buttonClass("primary")}>
          Get started
        </Link>
        <Link href={links.signIn} onClick={onNavigate} className={buttonClass("outline")}>
          Sign in
        </Link>
      </div>
    </div>
  );
}
