/** Sales tax in each US state, as of January 1, 2026: the state's own rate, and the average with local taxes. */
export type UsState = {
  code: string;
  name: string;
  state: number;
  local: number;
  /** Place on the map, counted from 1. */
  column: number;
  row: number;
};

/** The sections that the country list and the search link to. */
export const US_MAP = "united-states-map";

/** The states as tiles, roughly where they are in the country. */
const map = `
  AK  .   .   .   .   .   .   .   .   .   .   ME
  .   .   .   .   .   .   .   .   .   .   VT  NH
  .   WA  ID  MT  ND  MN  IL  WI  MI  NY  RI  MA
  .   OR  NV  WY  SD  IA  IN  OH  PA  NJ  CT  .
  .   CA  UT  CO  NE  MO  KY  WV  VA  MD  DE  .
  .   .   AZ  NM  KS  AR  TN  NC  SC  DC  .   .
  .   .   .   .   OK  LA  MS  AL  GA  .   .   .
  HI  .   .   .   TX  .   .   .   .   FL  .   .
`;

const rates: Record<string, [name: string, state: number, local: number]> = {
  AL: ["Alabama", 4, 9.46],
  AK: ["Alaska", 0, 1.82],
  AZ: ["Arizona", 5.6, 8.52],
  AR: ["Arkansas", 6.5, 9.46],
  CA: ["California", 7.25, 8.99],
  CO: ["Colorado", 2.9, 7.89],
  CT: ["Connecticut", 6.35, 6.35],
  DE: ["Delaware", 0, 0],
  DC: ["District of Columbia", 6, 6],
  FL: ["Florida", 6, 6.98],
  GA: ["Georgia", 4, 7.49],
  HI: ["Hawaii", 4, 4.5],
  ID: ["Idaho", 6, 6.03],
  IL: ["Illinois", 6.25, 8.96],
  IN: ["Indiana", 7, 7],
  IA: ["Iowa", 6, 6.94],
  KS: ["Kansas", 6.5, 8.69],
  KY: ["Kentucky", 6, 6],
  LA: ["Louisiana", 5, 10.11],
  ME: ["Maine", 5.5, 5.5],
  MD: ["Maryland", 6, 6],
  MA: ["Massachusetts", 6.25, 6.25],
  MI: ["Michigan", 6, 6],
  MN: ["Minnesota", 6.875, 8.14],
  MS: ["Mississippi", 7, 7.06],
  MO: ["Missouri", 4.225, 8.44],
  MT: ["Montana", 0, 0],
  NE: ["Nebraska", 5.5, 6.98],
  NV: ["Nevada", 6.85, 8.24],
  NH: ["New Hampshire", 0, 0],
  NJ: ["New Jersey", 6.625, 6.6],
  NM: ["New Mexico", 4.875, 7.67],
  NY: ["New York", 4, 8.54],
  NC: ["North Carolina", 4.75, 7],
  ND: ["North Dakota", 5, 7.09],
  OH: ["Ohio", 5.75, 7.29],
  OK: ["Oklahoma", 4.5, 9.06],
  OR: ["Oregon", 0, 0],
  PA: ["Pennsylvania", 6, 6.34],
  RI: ["Rhode Island", 7, 7],
  SC: ["South Carolina", 6, 7.49],
  SD: ["South Dakota", 4.2, 6.11],
  TN: ["Tennessee", 7, 9.61],
  TX: ["Texas", 6.25, 8.2],
  UT: ["Utah", 6.1, 7.42],
  VT: ["Vermont", 6, 6.39],
  VA: ["Virginia", 5.3, 5.77],
  WA: ["Washington", 6.5, 9.51],
  WV: ["West Virginia", 6, 6.59],
  WI: ["Wisconsin", 5, 5.72],
  WY: ["Wyoming", 4, 5.56],
};

/** In map order: left to right, then down. */
export const usStates: UsState[] = map
  .trim()
  .split("\n")
  .flatMap((line, row) =>
    line
      .trim()
      .split(/\s+/)
      .flatMap((code, column) => {
        if (code === ".") return [];
        const [name, state, local] = rates[code];
        return [{ code, name, state, local, column: column + 1, row: row + 1 }];
      }),
  );

export const usState = (code: string) => usStates.find((state) => state.code === code);

export const stateRateText = (rate: number) => (rate ? `${rate}%` : "None");
/** Averages always show two decimals, so they line up and read as averages. */
export const localRateText = (rate: number) => (rate ? `${rate.toFixed(2)}%` : "None");

/** The first three digits of a ZIP code, from and to, and the state they belong to. */
const zipRanges: [from: number, to: number, state: string][] = [
  [5, 5, "NY"],
  [10, 27, "MA"],
  [28, 29, "RI"],
  [30, 38, "NH"],
  [39, 49, "ME"],
  [50, 54, "VT"],
  [55, 55, "MA"],
  [56, 59, "VT"],
  [60, 69, "CT"],
  [70, 89, "NJ"],
  [100, 149, "NY"],
  [150, 196, "PA"],
  [197, 199, "DE"],
  [200, 200, "DC"],
  [201, 201, "VA"],
  [202, 205, "DC"],
  [206, 219, "MD"],
  [220, 246, "VA"],
  [247, 268, "WV"],
  [270, 289, "NC"],
  [290, 299, "SC"],
  [300, 319, "GA"],
  [320, 339, "FL"],
  [341, 349, "FL"],
  [350, 369, "AL"],
  [370, 385, "TN"],
  [386, 397, "MS"],
  [398, 399, "GA"],
  [400, 427, "KY"],
  [430, 459, "OH"],
  [460, 479, "IN"],
  [480, 499, "MI"],
  [500, 528, "IA"],
  [530, 549, "WI"],
  [550, 567, "MN"],
  [569, 569, "DC"],
  [570, 577, "SD"],
  [580, 588, "ND"],
  [590, 599, "MT"],
  [600, 629, "IL"],
  [630, 658, "MO"],
  [660, 679, "KS"],
  [680, 693, "NE"],
  [700, 714, "LA"],
  [716, 729, "AR"],
  [730, 732, "OK"],
  [733, 733, "TX"],
  [734, 749, "OK"],
  [750, 799, "TX"],
  [800, 816, "CO"],
  [820, 831, "WY"],
  [832, 838, "ID"],
  [840, 847, "UT"],
  [850, 865, "AZ"],
  [870, 884, "NM"],
  [885, 885, "TX"],
  [889, 898, "NV"],
  [900, 961, "CA"],
  [967, 968, "HI"],
  [970, 979, "OR"],
  [980, 994, "WA"],
  [995, 999, "AK"],
];

export const stateOfZip = (zip: string) => {
  if (!/^\d{5}$/.test(zip)) return;
  const area = Number(zip.slice(0, 3));
  const range = zipRanges.find(([from, to]) => area >= from && area <= to);
  return range && usState(range[2]);
};
