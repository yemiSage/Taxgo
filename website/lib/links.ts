/**
 * Every link on the site goes through this file.
 *
 * Pages that are not designed yet open the coming soon page; when one is
 * built, change its line here. Signing in and signing up happen in the app
 * itself, on the live site.
 */
export const LIVE_SITE = "https://taxgoglobal.com";

const live = (path: string) => `${LIVE_SITE}/en-ng${path}`;
const soon = "/coming-soon";

export const links = {
  // Built here
  home: "/",
  pricing: "/pricing",
  features: "/features",
  how: "/how",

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

  // Company and help
  taxCoverage: soon,
  help: soon,
  helpAndSupport: soon,
  updates: soon,
  accountants: soon,
  contact: soon,
  about: soon,
  partners: soon,
  terms: soon,
  privacy: soon,
  legal: soon,

  // One feature, another country or another language
  feature: soon,
  country: soon,
  language: soon,
} as const;
