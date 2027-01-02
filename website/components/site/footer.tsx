import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { Icon, type IconName } from "@/components/ui/icon";
import { Logo, Wordmark } from "@/components/ui/logo";
import { links } from "@/lib/links";
import { NewsletterForm } from "./newsletter-form";
import { CountrySelect, LanguageSelect } from "./region-select";

type FooterLink = { label: string; href: string };

const columns: { title: string; links: FooterLink[]; wide?: boolean }[] = [
  {
    title: "Apps",
    links: [
      { label: "GO Invoicing", href: links.invoicing },
      { label: "TG Micro Accounting", href: links.microAccounting },
      { label: "TG Accounting", href: links.accounting },
      { label: "TG HR & Payroll", href: links.hrPayroll },
      { label: "TG Retail Xpress", href: links.retail },
      { label: "All apps", href: links.apps },
    ],
  },
  {
    title: "Product",
    links: [
      { label: "All features", href: links.features },
      { label: "AI assistant", href: links.feature },
      { label: "Packages and prices", href: links.pricing },
      { label: "Move from another program", href: links.feature },
      { label: "Countries and languages", href: links.feature },
      { label: "Tax coverage by country", href: links.taxCoverage },
    ],
  },
  {
    title: "Company",
    wide: true,
    links: [
      { label: "About us", href: links.about },
      { label: "How it works", href: links.how },
      { label: "Partners", href: links.partners },
      { label: "Security and roles", href: links.feature },
      { label: "Help Center", href: links.help },
      { label: "Contact us", href: links.contact },
    ],
  },
];

const legal: FooterLink[] = [
  { label: "Terms", href: links.terms },
  { label: "Privacy", href: links.privacy },
  { label: "Legal", href: links.legal },
  { label: "Cookie settings", href: links.privacy },
];

/** The company's social addresses are not known yet, so these open the contact page. */
const socials: { icon: IconName; label: string; href: string }[] = [
  { icon: "facebook", label: "Facebook", href: links.contact },
  { icon: "instagram", label: "Instagram", href: links.contact },
  { icon: "whatsapp", label: "WhatsApp", href: links.contact },
  { icon: "mail", label: "Email", href: links.contact },
];

/**
 * No boxes: everything hangs from the large name at the bottom. The brand and the
 * newsletter stand over "Tax"; on a wide screen the menus start where "GO" does.
 */
export function Footer() {
  return (
    <footer className="bg-brand-wash">
      <div className="wrap pt-12 pb-6 lg:pt-16 lg:pb-8">
        <div className="grid gap-y-10 lg:grid-cols-2 min-[90rem]:grid-cols-[57.5%_1fr]">
          <div className="flex flex-col gap-8 md:max-lg:grid md:max-lg:grid-cols-2 lg:max-w-86 lg:gap-10">
            <div className="max-w-86">
              <Link href={links.home} className="block w-fit rounded-sm">
                <Logo id="footer-logo" height={28} />
              </Link>
              <p className="mt-4 text-b3">
                A suite of business apps on the same books: invoicing, accounting, payroll, stock and more.
              </p>
            </div>
            <div className="max-w-100">
              <h2 className="text-b2 font-semibold text-grey-8">Newsletter</h2>
              <p className="mt-1 mb-4 text-b3">
                Tax dates, product updates and practical tips for keeping your books in order.
              </p>
              <NewsletterForm />
            </div>
            <ul className="mt-auto flex gap-4 text-grey-7">
              {socials.map((social) => (
                <li key={social.label}>
                  <Link href={social.href} aria-label={social.label} className="block transition-colors hover:text-brand-5">
                    <Icon name={social.icon} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:flex md:justify-between">
            {columns.map((column) => (
              <div key={column.title} className={column.wide ? "max-md:col-span-2" : ""}>
                <h2 className="text-b2 font-semibold text-grey-8">{column.title}</h2>
                <ul
                  className={`mt-5 grid gap-x-5 gap-y-4 text-b3 md:grid-cols-1 md:gap-y-3 ${
                    column.wide ? "grid-cols-2" : ""
                  }`}
                >
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="underline-draw text-grey-7 hover:text-brand-5">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Reveal className="mt-12 lg:mt-20">
          <Wordmark className="aspect-[1248/220] text-brand-1 opacity-20" />
        </Reveal>

        <div className="mt-5 flex flex-col gap-4 text-b3 text-grey-6 md:flex-row md:flex-wrap md:justify-between lg:mt-6">
          <p className="order-last max-md:text-cap md:max-lg:w-full lg:order-first">© 2027 Taxgoglobal Corporation. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {legal.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="underline-draw hover:text-brand-5">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-6 font-medium">
            <LanguageSelect />
            <CountrySelect />
          </div>
        </div>
      </div>
    </footer>
  );
}
