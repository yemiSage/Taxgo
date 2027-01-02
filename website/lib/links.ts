/**
 * Every link on the site goes through this file.
 *
 * Pages that are not designed yet open the coming soon page; when one is
 * built, change its line here. Signing in and signing up happen in the app
 * itself, on the live site.
 */
export const LIVE_SITE = "https://taxgoglobal.com";

/** The number in "How do I talk to a person?" (lib/faqs.ts). The chat shows it too. */
export const PHONE = "+1\u00a0(800)\u00a0929-7218";

const live = (path: string) => `${LIVE_SITE}/en-ng${path}`;
const soon = "/coming-soon";

export const links = {
  // Built here
  home: "/",
  pricing: "/pricing",
  features: "/features",
  how: "/how",
  taxCoverage: "/tax-coverage",
  help: "/help",
  accountants: "/accountants",

  // Account
  register: live("/register"),
  signIn: live("/login"),
  startInvoicing: live("/register?package=invoicing"),
  startMicro: live("/register?package=small"),
  startAccounting: live("/register?package=accounting"),
  startSuite: live("/register?package=complete"),

  // Apps
  apps: soon,
  invoicing: soon,
  microAccounting: soon,
  accounting: soon,
  finance: soon,
  retail: soon,
  distribution: soon,
  manufacturing: soon,
  hrPayroll: soon,
  crm: soon,
  suite: soon,

  // Company
  contact: soon,
  about: soon,
  partners: soon,
  terms: soon,
  privacy: soon,
  legal: soon,

  // One feature, one guide, another country or another language
  feature: soon,
  guide: soon,
  helpTopic: soon,
  country: soon,
  language: soon,
} as const;
