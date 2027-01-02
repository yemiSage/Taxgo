/** The countries on the tax coverage page, by region, with the standard rate in each one. */
export type TaxCountry = {
  /** Names the flag in public/flags.svg. */
  code: string;
  name: string;
  tax: string;
  detail?: string;
  /** A number is a percentage. Words are shown as they are. */
  rate: number | string;
  /** Other names people search for. */
  also?: string;
};

export type TaxRegion = { id: string; name: string; text: string; countries: TaxCountry[] };

export const taxRegions: TaxRegion[] = [
  {
    id: "africa",
    name: "Africa",
    text: "VAT in every country here, from 7.5% in Nigeria to 20% in Morocco.",
    countries: [
      { code: "ci", name: "Côte d’Ivoire", tax: "VAT", rate: 18, also: "Ivory Coast" },
      { code: "eg", name: "Egypt", tax: "VAT", detail: "E-invoicing", rate: 14 },
      { code: "et", name: "Ethiopia", tax: "VAT", rate: 15 },
      { code: "gh", name: "Ghana", tax: "VAT", detail: "Plus statutory levies", rate: "15%+" },
      { code: "ke", name: "Kenya", tax: "VAT", detail: "eTIMS e-invoicing", rate: 16 },
      { code: "ma", name: "Morocco", tax: "VAT", rate: 20 },
      { code: "ng", name: "Nigeria", tax: "VAT", rate: 7.5 },
      { code: "rw", name: "Rwanda", tax: "VAT", rate: 18 },
      { code: "za", name: "South Africa", tax: "VAT", rate: 15 },
      { code: "tz", name: "Tanzania", tax: "VAT", rate: 18 },
      { code: "ug", name: "Uganda", tax: "VAT", detail: "EFRIS e-invoicing", rate: 18 },
      { code: "zm", name: "Zambia", tax: "VAT", rate: 16 },
    ],
  },
  {
    id: "americas",
    name: "Americas",
    text: "From 5% GST in Canada to 21% IVA in Argentina.",
    countries: [
      { code: "ar", name: "Argentina", tax: "IVA", rate: 21 },
      {
        code: "br",
        name: "Brazil",
        tax: "ICMS, PIS/COFINS",
        detail: "Dual VAT (CBS/IBS) phasing in from 2026",
        rate: "Varies",
      },
      {
        code: "ca",
        name: "Canada",
        tax: "GST",
        detail: "Provincial sales tax on top in most provinces",
        rate: 5,
        also: "HST PST",
      },
      { code: "cl", name: "Chile", tax: "IVA", rate: 19 },
      { code: "co", name: "Colombia", tax: "IVA", rate: 19 },
      { code: "do", name: "Dominican Republic", tax: "ITBIS", rate: 18 },
      { code: "jm", name: "Jamaica", tax: "GCT", rate: 15 },
      { code: "mx", name: "Mexico", tax: "IVA", detail: "8% in the northern border region", rate: 16 },
      { code: "pe", name: "Peru", tax: "IGV", detail: "Including municipal promotion tax", rate: 18 },
      {
        code: "us",
        name: "United States",
        tax: "Sales tax",
        detail: "No federal VAT. State rates run from 0 to 7.25%.",
        rate: "Varies",
        also: "US USA America",
      },
    ],
  },
  {
    id: "asia-middle-east",
    name: "Asia & Middle East",
    text: "From 5% in Oman and the UAE to 20% in Armenia.",
    countries: [
      { code: "am", name: "Armenia", tax: "VAT", rate: 20 },
      { code: "az", name: "Azerbaijan", tax: "VAT", rate: 18 },
      { code: "bn", name: "Brunei", tax: "No VAT or GST", rate: "None" },
      { code: "kh", name: "Cambodia", tax: "VAT", rate: 10 },
      { code: "cn", name: "China", tax: "VAT", rate: 13 },
      { code: "in", name: "India", tax: "GST", rate: 18 },
      { code: "id", name: "Indonesia", tax: "VAT", detail: "Up from 11% in 2025", rate: 12 },
      { code: "jp", name: "Japan", tax: "Consumption tax", detail: "Reduced 8%", rate: 10 },
      { code: "kz", name: "Kazakhstan", tax: "VAT", rate: 16 },
      { code: "la", name: "Laos", tax: "VAT", rate: 10 },
      {
        code: "my",
        name: "Malaysia",
        tax: "Sales & service tax",
        detail: "10% sales tax and 8% service tax",
        rate: "No VAT",
        also: "SST",
      },
      {
        code: "mm",
        name: "Myanmar",
        tax: "Commercial tax",
        detail: "5% commercial tax",
        rate: "No VAT",
        also: "Burma",
      },
      { code: "om", name: "Oman", tax: "VAT", rate: 5 },
      {
        code: "pk",
        name: "Pakistan",
        tax: "Sales tax",
        detail: "On goods. 15% to 16% on services",
        rate: 18,
      },
      { code: "ph", name: "Philippines", tax: "VAT", rate: 12 },
      { code: "sa", name: "Saudi Arabia", tax: "VAT", detail: "ZATCA e-invoicing", rate: 15, also: "KSA" },
      { code: "sg", name: "Singapore", tax: "GST", rate: 9 },
      {
        code: "th",
        name: "Thailand",
        tax: "VAT",
        detail: "Reduced by royal decree. The statutory rate is 10%",
        rate: 7,
      },
      { code: "tl", name: "Timor-Leste", tax: "No VAT or GST", rate: "None", also: "East Timor" },
      { code: "ae", name: "United Arab Emirates", tax: "VAT", rate: 5, also: "UAE Dubai" },
      {
        code: "vn",
        name: "Vietnam",
        tax: "VAT",
        detail: "Temporary rate on most goods and services. Standard is 10%",
        rate: 8,
      },
    ],
  },
  {
    id: "australia-oceania",
    name: "Australia & Oceania",
    text: "10% in Australia and Papua New Guinea, 15% in the others.",
    countries: [
      { code: "au", name: "Australia", tax: "GST", detail: "BAS-ready reporting", rate: 10 },
      { code: "nz", name: "New Zealand", tax: "GST", rate: 15 },
      { code: "pg", name: "Papua New Guinea", tax: "GST", rate: 10 },
      { code: "ws", name: "Samoa", tax: "VAGST", rate: 15 },
      { code: "to", name: "Tonga", tax: "Consumption tax", rate: 15 },
    ],
  },
  {
    id: "europe-north-west",
    name: "Europe, north & west",
    text: "From 8.1% in Switzerland to 25.5% in Finland.",
    countries: [
      { code: "at", name: "Austria", tax: "VAT", detail: "Reduced 10%, 13%", rate: 20 },
      { code: "be", name: "Belgium", tax: "VAT", detail: "Reduced 6%, 12%", rate: 21 },
      { code: "dk", name: "Denmark", tax: "VAT", detail: "No general reduced rate", rate: 25 },
      { code: "ee", name: "Estonia", tax: "VAT", detail: "Reduced 9%, 13%", rate: 24 },
      { code: "fi", name: "Finland", tax: "VAT", detail: "Reduced 10%, 13.5%", rate: 25.5 },
      { code: "fr", name: "France", tax: "VAT", detail: "Reduced 2.1%, 5.5%, 10%", rate: 20 },
      { code: "de", name: "Germany", tax: "VAT", detail: "Reduced 7%", rate: 19 },
      { code: "ie", name: "Ireland", tax: "VAT", detail: "Reduced 4.8%, 9%, 13.5%", rate: 23 },
      { code: "lv", name: "Latvia", tax: "VAT", detail: "Reduced 5%, 12%", rate: 21 },
      { code: "lt", name: "Lithuania", tax: "VAT", detail: "Reduced 5%, 12%", rate: 21 },
      { code: "lu", name: "Luxembourg", tax: "VAT", detail: "Reduced 3%, 8%, 14%", rate: 17 },
      { code: "nl", name: "Netherlands", tax: "VAT", detail: "Reduced 9%", rate: 21, also: "Holland" },
      { code: "se", name: "Sweden", tax: "VAT", detail: "Reduced 6%, 12%", rate: 25 },
      { code: "ch", name: "Switzerland", tax: "VAT", detail: "Reduced 2.6%, 3.8%", rate: 8.1 },
      {
        code: "gb",
        name: "United Kingdom",
        tax: "VAT",
        detail: "Reduced 5%. Making Tax Digital",
        rate: 20,
        also: "UK Great Britain England Scotland Wales",
      },
    ],
  },
  {
    id: "europe-south-east",
    name: "Europe, south & east",
    text: "From 18% in Malta to 27% in Hungary.",
    countries: [
      { code: "bg", name: "Bulgaria", tax: "VAT", detail: "Reduced 9%", rate: 20 },
      { code: "hr", name: "Croatia", tax: "VAT", detail: "Reduced 5%, 13%", rate: 25 },
      { code: "cy", name: "Cyprus", tax: "VAT", detail: "Reduced 3%, 5%, 9%", rate: 19 },
      { code: "cz", name: "Czechia", tax: "VAT", detail: "Reduced 12%", rate: 21, also: "Czech Republic" },
      {
        code: "gr",
        name: "Greece",
        tax: "VAT",
        detail: "Reduced 4%, 6%, 13%, and 17% on certain Aegean islands",
        rate: 24,
      },
      { code: "hu", name: "Hungary", tax: "VAT", detail: "Reduced 5%, 18%", rate: 27 },
      { code: "it", name: "Italy", tax: "VAT", detail: "Reduced 4%, 5%, 10%. SDI e-invoicing", rate: 22 },
      { code: "mt", name: "Malta", tax: "VAT", detail: "Reduced 5%, 7%, 12%", rate: 18 },
      { code: "pl", name: "Poland", tax: "VAT", detail: "Reduced 5%, 8%", rate: 23 },
      { code: "pt", name: "Portugal", tax: "VAT", detail: "Reduced 6%, 13%", rate: 23 },
      { code: "ro", name: "Romania", tax: "VAT", detail: "Reduced 11%", rate: 21 },
      { code: "sk", name: "Slovakia", tax: "VAT", detail: "Reduced 5%, 19%", rate: 23 },
      { code: "si", name: "Slovenia", tax: "VAT", detail: "Reduced 5%, 9.5%", rate: 22 },
      { code: "es", name: "Spain", tax: "VAT", detail: "Reduced 4%, 10%", rate: 21 },
    ],
  },
];

export const taxCountries = taxRegions.flatMap((region) => region.countries);

export const taxCountry = (code: string) => {
  const country = taxCountries.find((item) => item.code === code);
  if (!country) throw new Error(`No tax country with the code "${code}"`);
  return country;
};

/** "Côte d’Ivoire" becomes "cote-d-ivoire", so a link can open the page at a country. */
export const placeId = (name: string) =>
  name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");

export const rateText = (rate: number | string) => (typeof rate === "number" ? `${rate}%` : rate);
