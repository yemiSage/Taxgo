import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";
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

export function Footer() {
  return (
    <footer className="bg-brand-wash">
      <div className="wrap flex flex-col gap-10 pt-12 pb-6 lg:gap-16 lg:py-10">
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:flex lg:justify-between lg:gap-8">
          <div className="col-span-2 max-w-85 lg:w-66 lg:shrink">
            <Link href={links.home} className="inline-block rounded-sm">
              <Logo id="footer-logo" height={28} />
            </Link>
            <p className="mt-4 text-b3">
              A suite of business apps on the same books: invoicing, accounting, payroll, stock and more.
            </p>
            <ul className="mt-4 flex gap-4 text-grey-7 lg:mt-3">
              {socials.map((social) => (
                <li key={social.label}>
                  <Link href={social.href} aria-label={social.label} className="block transition-colors hover:text-brand-5">
                    <Icon name={social.icon} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {columns.map((column) => (
            <div key={column.title} className={column.wide ? "col-span-2" : ""}>
              <h2 className="text-b2 font-semibold text-grey-8 lg:text-b1">{column.title}</h2>
              <ul
                className={`mt-5 grid gap-x-5 gap-y-4 text-b3 lg:grid-cols-1 lg:gap-y-3 ${
                  column.wide ? "grid-cols-2" : ""
                }`}
              >
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-grey-7 transition-colors hover:text-brand-5">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 lg:w-86 lg:shrink">
            <h2 className="text-b2 font-semibold text-grey-8 lg:text-b1">Newsletter</h2>
            <p className="mt-5 mb-5 text-b3">
              Tax dates, product updates and practical tips for keeping your books in order.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="flex flex-col-reverse items-center gap-5 rounded-2xl border border-brand-1 bg-white p-6 text-center text-b3 text-grey-6 lg:flex-row lg:gap-6 lg:py-4 lg:text-left">
          <p className="max-lg:text-cap lg:mr-auto">
            © 2026 Taxgoglobal Corporation. All rights reserved.
          </p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {legal.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="transition-colors hover:text-brand-5">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <span className="h-px w-full bg-grey-2 lg:h-5 lg:w-px" />
          <div className="flex items-center gap-6 font-medium text-grey-8">
            <LanguageSelect />
            <CountrySelect />
          </div>
        </div>
      </div>
    </footer>
  );
}
