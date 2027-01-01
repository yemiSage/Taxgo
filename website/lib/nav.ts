import type { IconName } from "@/components/ui/icon";
import { links } from "./links";
import { productBySlug } from "./products";

export const productGroups = [
  {
    title: "Get paid and keep the books",
    items: ["invoicing", "micro-accounting", "accounting", "finance"].map(productBySlug),
  },
  {
    title: "Sell, stock and make",
    items: ["retail", "distribution", "manufacturing"].map(productBySlug),
  },
  {
    title: "People and customers",
    items: ["hr-payroll", "crm"].map(productBySlug),
  },
];

export type SolutionItem = {
  title: string;
  text: string;
  photo: string;
  /** Which part of the photo to keep when it is cropped. */
  position?: string;
  href: string;
};

export const solutionGroups: { title: string; items: SolutionItem[] }[] = [
  {
    title: "By business size",
    items: [
      {
        title: "Freelancers",
        text: "Invoicing with your own logo, no payment and no company needed",
        photo: "/images/photos/freelancers.webp",
        position: "50% 22%",
        href: links.invoicing,
      },
      {
        title: "Small businesses",
        text: "Simple books, bank and reports for a few dollars a month",
        photo: "/images/photos/small-businesses.webp",
        position: "50% 25%",
        href: links.microAccounting,
      },
      {
        title: "Growing companies",
        text: "Full books with sales, purchasing, stock and tax",
        photo: "/images/photos/growing-companies.webp",
        position: "50% 24%",
        href: links.accounting,
      },
    ],
  },
  {
    title: "By industry",
    items: [
      {
        title: "Shops and restaurants",
        text: "A till that scans, takes payment and tracks stock",
        photo: "/images/photos/shops-and-restaurants.webp",
        position: "50% 30%",
        href: links.retail,
      },
      {
        title: "Distributors and manufacturers",
        text: "Warehouses, vans and production in one place",
        photo: "/images/photos/distributors.webp",
        position: "50% 22%",
        href: links.distribution,
      },
      {
        title: "Churches and non-profits",
        text: "Record giving and spending with the right accounts",
        photo: "/images/photos/non-profits-menu.webp",
        position: "50% 34%",
        href: links.microAccounting,
      },
    ],
  },
];

export type ResourceItem = { title: string; text: string; icon: IconName; href: string };

export const resourceGroups: { title: string; items: ResourceItem[] }[] = [
  {
    title: "Learn",
    items: [
      { title: "All features", text: "What every app can do", icon: "all-features", href: links.features },
      { title: "How it works", text: "See what she does with your data", icon: "how-it-works", href: links.how },
      {
        title: "Tax coverage by country",
        text: "VAT, GST and sales tax rules",
        icon: "tax-coverage-by-country",
        href: links.taxCoverage,
      },
      { title: "What’s new", text: "New features as they ship", icon: "what-s-new", href: links.updates },
    ],
  },
  {
    title: "Support",
    items: [
      { title: "Help Center", text: "Guides for every app", icon: "help-center", href: links.help },
      { title: "Help and support", text: "Get help inside the app", icon: "help-and-support", href: links.helpAndSupport },
      {
        title: "Work with an accountant",
        text: "Qualified help, on demand",
        icon: "work-with-an-accountant",
        href: links.accountants,
      },
      { title: "Contact us", text: "Chat, call or send an email", icon: "contact-us", href: links.contact },
    ],
  },
  {
    title: "Company",
    items: [
      { title: "About us", text: "Our story, from Dublin to here", icon: "about-us", href: links.about },
      { title: "Partners", text: "Who we build and work with", icon: "partners", href: links.partners },
    ],
  },
];
