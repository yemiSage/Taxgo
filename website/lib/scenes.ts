/**
 * How the pictures on the Home page act out what they show.
 *
 * The picture files are made of named groups. Here each group is a part with
 * its place in the drawing (`box`: x, y, width, height) and, if it moves, how.
 * Every move ends in the finished drawing, so a part only says where it comes
 * from. Times are in milliseconds.
 */
export type Move =
  | "arrive"
  | "leave"
  | "grow-right"
  | "grow-up"
  | "grow-down"
  | "press"
  | "print"
  | "draw"
  /** Text appearing letter by letter, and the cursor that runs ahead of it. */
  | "type"
  | "caret"
  /** The bubble with three dots before a message, and its dots. */
  | "typing"
  | "dot"
  /** A ring spreading out from a dot. */
  | "halo";

export type ScenePart = {
  id: string;
  box: [number, number, number, number];
  move?: Move;
  delay?: number;
  duration?: number;
  ease?: string;
  /** Where an arriving part starts. It fades in unless `opacity` says otherwise. */
  from?: { x?: string; y?: string; scale?: number; rotate?: string; opacity?: number };
  /** A picture file to show instead of a group. */
  image?: string;
  /** The group to show, when several parts share one. */
  group?: string;
};

export type Scene = { file: string; viewBox: [number, number, number, number]; parts: ScenePart[] };

export const scenes: Record<string, Scene> = {
  // The quote and the reminder rise behind the invoice, its lines fill in, and the payment arrives.
  invoicing: {
    file: "/images/products/invoicing.svg",
    viewBox: [58.437, 132.435, 296.489, 269.058],
    parts: [
      {
        id: "quote",
        box: [84.95, 133.43, 202.63, 59.74],
        move: "arrive",
        delay: 260,
        duration: 600,
        from: { y: "94%", opacity: 1 },
      },
      {
        id: "reminder",
        box: [72.2, 161.5, 228.15, 59.74],
        move: "arrive",
        delay: 140,
        duration: 600,
        from: { y: "47%", opacity: 1 },
      },
      { id: "corner", box: [59.44, 189.57, 253.66, 181.58], move: "leave", delay: 1150, duration: 250 },
      { id: "card", box: [59.44, 189.57, 253.66, 181.58] },
      { id: "line-1", box: [85.16, 254.84, 84.2, 5.1], move: "grow-right", delay: 420, duration: 600 },
      { id: "line-2", box: [85.16, 275.26, 112.27, 5.1], move: "grow-right", delay: 500, duration: 600 },
      { id: "line-3", box: [85.16, 295.67, 68.89, 5.1], move: "grow-right", delay: 580, duration: 600 },
      { id: "pay", box: [238.26, 326.29, 59.33, 25.52], move: "press", delay: 900 },
      {
        id: "received",
        box: [201.05, 361.8, 152.87, 38.69],
        move: "arrive",
        delay: 1150,
        from: { y: "12px", scale: 0.96 },
      },
    ],
  },
  // The message is sent, then the entry fills itself in.
  "micro-accounting": {
    file: "/images/products/micro-accounting.svg",
    viewBox: [40.305, 609.955, 294.481, 230.052],
    parts: [
      { id: "card", box: [41.3, 656.89, 259.31, 182.12] },
      { id: "type", box: [67.57, 721.89, 206.34, 8.08], move: "arrive", delay: 520, from: { x: "-8px" } },
      { id: "category", box: [67.72, 742.13, 206.08, 8.32], move: "arrive", delay: 640, from: { x: "-8px" } },
      {
        id: "paid-from",
        box: [68.03, 762.53, 205.99, 6.56],
        move: "arrive",
        delay: 760,
        from: { x: "-8px" },
      },
      { id: "amount", box: [57.33, 794.94, 94.09, 23.24], move: "arrive", delay: 900, from: { y: "6px" } },
      {
        id: "confirm",
        box: [226.14, 793.88, 58.69, 25.52],
        move: "arrive",
        delay: 1000,
        from: { scale: 0.9 },
      },
      {
        id: "message",
        box: [210.35, 610.95, 123.44, 31.58],
        move: "arrive",
        delay: 120,
        from: { y: "10px", scale: 0.96 },
      },
    ],
  },
  // The invoice lands and its lines post to the ledger, until both sides balance.
  accounting: {
    file: "/images/products/accounting.svg",
    viewBox: [30.098, 1074.35, 304.687, 219.85],
    parts: [
      { id: "card", box: [59.17, 1100.87, 274.62, 192.33] },
      { id: "row-1", box: [75.23, 1181.73, 181.11, 7.6], move: "arrive", delay: 420, from: { y: "6px" } },
      { id: "row-2", box: [75.24, 1210.43, 242.33, 7.61], move: "arrive", delay: 540, from: { y: "6px" } },
      { id: "row-3", box: [75.23, 1239.23, 242.34, 7.52], move: "arrive", delay: 660, from: { y: "6px" } },
      { id: "total", box: [75.15, 1267.76, 242.52, 7.84], move: "arrive", delay: 820, from: { y: "6px" } },
      {
        id: "balanced",
        box: [259.95, 1124.31, 58.05, 15.31],
        move: "arrive",
        delay: 1080,
        from: { scale: 0.85 },
      },
      { id: "invoice", box: [31.1, 1075.35, 121.52, 39.23], move: "arrive", delay: 60, from: { y: "-10px" } },
    ],
  },
  // Cash builds up, and the bank line meets its invoice.
  finance: {
    file: "/images/products/finance.svg",
    viewBox: [33.925, 1548.95, 304.687, 189.23],
    parts: [
      { id: "cash", box: [34.93, 1549.95, 302.69, 64.75] },
      { id: "bar-1", box: [250.38, 1584.88, 7.66, 12.76], move: "grow-up", delay: 150, duration: 550 },
      { id: "bar-2", box: [263.14, 1579.78, 7.66, 17.86], move: "grow-up", delay: 210, duration: 550 },
      { id: "bar-3", box: [275.89, 1582.33, 7.66, 15.31], move: "grow-up", delay: 270, duration: 550 },
      { id: "bar-4", box: [288.65, 1574.67, 7.66, 22.97], move: "grow-up", delay: 330, duration: 550 },
      { id: "bar-5", box: [301.41, 1577.22, 7.66, 20.41], move: "grow-up", delay: 390, duration: 550 },
      { id: "bar-6", box: [314.17, 1567.02, 7.66, 30.62], move: "grow-up", delay: 450, duration: 550 },
      {
        id: "bank-line",
        box: [34.93, 1623.95, 145.76, 80.06],
        move: "arrive",
        delay: 250,
        duration: 700,
        from: { x: "-10px", opacity: 1 },
      },
      {
        id: "invoice",
        box: [191.85, 1623.95, 145.76, 80.06],
        move: "arrive",
        delay: 250,
        duration: 700,
        from: { x: "10px", opacity: 1 },
      },
      { id: "link", box: [171.99, 1648.42, 29.2, 29.2], move: "arrive", delay: 800, from: { scale: 0.6 } },
      {
        id: "matched",
        box: [126.78, 1713.26, 120.88, 23.92],
        move: "arrive",
        delay: 1050,
        from: { y: "10px" },
      },
    ],
  },
  // The receipt prints, and the stock and the drawer follow.
  retail: {
    file: "/images/products/retail.svg",
    viewBox: [24.516, 1995.65, 323.665, 212.51],
    parts: [
      { id: "receipt", box: [25.52, 1996.65, 173.51, 210.51], move: "print", delay: 80, duration: 1000 },
      { id: "stock", box: [207.8, 2022.64, 139.38, 69.85] },
      { id: "left", box: [257.09, 2067.98, 35.87, 9.49], move: "arrive", delay: 900, from: { x: "-6px" } },
      { id: "till", box: [207.8, 2101.74, 139.38, 75.6] },
      {
        id: "balanced",
        box: [219.55, 2154.96, 86.37, 10.63],
        move: "arrive",
        delay: 1150,
        from: { x: "-6px" },
      },
    ],
  },
  // The delivery moves along, one stop at a time.
  distribution: {
    file: "/images/products/distribution.svg",
    viewBox: [39.029, 2459.25, 295.118, 205.81],
    parts: [
      { id: "note", box: [40.03, 2460.25, 167.45, 201.89] },
      { id: "line-1", box: [65.39, 2531.53, 1.28, 12.76], move: "grow-down", delay: 320, duration: 250 },
      { id: "line-2", box: [65.39, 2569.81, 1.28, 12.76], move: "grow-down", delay: 620, duration: 250 },
      { id: "line-3", box: [65.39, 2608.08, 1.28, 12.76], move: "grow-down", delay: 920, duration: 250 },
      {
        id: "confirmed",
        box: [55.82, 2508.57, 95.35, 20.49],
        move: "arrive",
        delay: 120,
        from: { y: "6px" },
      },
      { id: "packed", box: [55.82, 2546.84, 86.97, 22.02], move: "arrive", delay: 420, from: { y: "6px" } },
      { id: "van", box: [55.82, 2585.12, 86.01, 21.47], move: "arrive", delay: 720, from: { y: "6px" } },
      {
        id: "delivered",
        box: [55.82, 2623.39, 99.54, 22.01],
        move: "arrive",
        delay: 1020,
        from: { y: "6px" },
      },
      { id: "stores", box: [218.64, 2460.25, 114.5, 203.81] },
      { id: "level-1", box: [229.33, 2509.21, 74.14, 3.83], move: "grow-right", delay: 300, duration: 800 },
      { id: "level-2", box: [229.33, 2579.38, 32.32, 3.83], move: "grow-right", delay: 420, duration: 800 },
      { id: "level-3", box: [229.33, 2649.55, 58.93, 3.83], move: "grow-right", delay: 540, duration: 800 },
    ],
  },
  // The batch runs to 82% while its materials are listed.
  manufacturing: {
    file: "/images/products/manufacturing.svg",
    viewBox: [35.201, 2917.9, 302.773, 207.09],
    parts: [
      { id: "batch", box: [31.7, 2914.4, 143.28, 170.71] },
      { id: "ring", box: [59.29, 2935.29, 88.1, 88.1], move: "draw", delay: 150, duration: 1000 },
      { id: "batch-text", box: [52.99, 2969.05, 100.39, 94.82] },
      { id: "bill", box: [181.64, 2939.32, 155.33, 184.67] },
      { id: "item-1", box: [208.06, 3001.67, 102.18, 6.47], move: "arrive", delay: 350, from: { y: "6px" } },
      { id: "item-2", box: [207.92, 3022.01, 102.42, 8.36], move: "arrive", delay: 450, from: { y: "6px" } },
      { id: "item-3", box: [208.37, 3042.5, 101.79, 6.47], move: "arrive", delay: 550, from: { y: "6px" } },
      { id: "item-4", box: [208.37, 3062.91, 101.79, 6.47], move: "arrive", delay: 650, from: { y: "6px" } },
      { id: "unit-cost", box: [198, 3097.09, 122.28, 7.39], move: "arrive", delay: 850, from: { y: "6px" } },
    ],
  },
  // The team lines up, the run is approved, and the deductions are worked out.
  "hr-payroll": {
    file: "/images/products/hr-payroll.svg",
    viewBox: [45.408, 3366.99, 282.36, 227.5],
    parts: [
      { id: "payroll", box: [46.41, 3367.99, 280.36, 54.54] },
      { id: "approve", box: [252.93, 3382.5, 60.6, 25.52], move: "press", delay: 800 },
      {
        id: "person-1",
        box: [66.82, 3429.23, 239.53, 41.78],
        move: "arrive",
        delay: 120,
        from: { y: "10px" },
      },
      {
        id: "person-2",
        box: [66.82, 3475.16, 239.53, 41.78],
        move: "arrive",
        delay: 210,
        from: { y: "10px" },
      },
      {
        id: "person-3",
        box: [66.82, 3521.09, 239.53, 41.78],
        move: "arrive",
        delay: 300,
        from: { y: "10px" },
      },
      {
        id: "worked-out",
        box: [98.08, 3569.57, 178.29, 23.92],
        move: "arrive",
        delay: 1050,
        from: { y: "10px", scale: 0.96 },
      },
    ],
  },
  // The customer says yes, and the deal moves from its empty slot to Won.
  crm: {
    file: "/images/products/crm.svg",
    viewBox: [24.995, 3827.08, 305.803, 225.43],
    parts: [
      { id: "board", box: [43.38, 3828.08, 286.42, 199.03] },
      {
        id: "deal",
        box: [182.49, 3860.37, 124.97, 74.67],
        move: "arrive",
        delay: 850,
        duration: 800,
        from: { x: "-106%", y: "86%", rotate: "4deg", opacity: 1 },
      },
      {
        id: "message",
        box: [25.99, 4009.72, 177.02, 41.79],
        move: "arrive",
        delay: 120,
        from: { y: "10px", scale: 0.96 },
      },
    ],
  },
  // She greets you; two files are dropped in and a question is typed.
  "step-1": {
    file: "/images/steps/step-1.svg",
    viewBox: [31.5, 49.9, 321, 261],
    parts: [
      { id: "window", box: [32.5, 50.9, 319, 259] },
      { id: "avatar", box: [48, 66.4, 28, 28], image: "/images/steps/preston.webp" },
      { id: "typing", box: [44, 110.4, 58, 34], move: "typing", delay: 150, duration: 950 },
      { id: "dot-1", box: [59, 124.4, 6, 6], move: "dot", delay: 200, duration: 850 },
      { id: "dot-2", box: [70, 124.4, 6, 6], move: "dot", delay: 320, duration: 730 },
      { id: "dot-3", box: [81, 124.4, 6, 6], move: "dot", delay: 440, duration: 610 },
      { id: "message", box: [44, 110.4, 264, 56], move: "arrive", delay: 1050, from: { y: "8px" } },
      { id: "receipt", box: [52.5, 186.9, 136, 27], move: "arrive", delay: 1650, from: { y: "8px" } },
      { id: "statement", box: [193.5, 186.9, 130, 27], move: "arrive", delay: 1800, from: { y: "8px" } },
      {
        id: "question",
        box: [56.45, 230.3, 168.89, 15],
        move: "type",
        delay: 2300,
        duration: 1200,
        ease: "steps(24)",
      },
      {
        id: "caret",
        box: [229, 228.4, 1.5, 16],
        move: "caret",
        delay: 2300,
        duration: 1200,
        ease: "steps(24)",
        from: { x: "-11500%", opacity: 1 },
      },
      { id: "send", box: [300, 258.4, 32, 32], move: "press", delay: 3750 },
    ],
  },
  // You ask for the payroll run, and she ticks off each stage.
  "step-2": {
    file: "/images/steps/step-2.svg",
    viewBox: [452.83, 41.9, 321, 277],
    parts: [
      { id: "window", box: [453.83, 42.9, 319, 275] },
      { id: "request", box: [602.33, 58.4, 155, 36], move: "arrive", delay: 150, from: { y: "8px" } },
      { id: "working", box: [469.78, 115.41, 287.03, 12.95], move: "arrive", delay: 700, from: { y: "6px" } },
      {
        id: "line",
        box: [480.83, 168.4, 1, 48],
        move: "grow-down",
        delay: 1500,
        duration: 1200,
        ease: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      {
        id: "tick-1",
        box: [476.83, 152.9, 9, 7],
        move: "arrive",
        delay: 1250,
        duration: 350,
        from: { scale: 0.4 },
      },
      { id: "read", box: [502.48, 151.4, 119.56, 10.14], move: "arrive", delay: 1200, from: { x: "-6px" } },
      {
        id: "tick-2",
        box: [476.83, 188.9, 9, 7],
        move: "arrive",
        delay: 2050,
        duration: 350,
        from: { scale: 0.4 },
      },
      {
        id: "worked-out",
        box: [501.78, 187.42, 184.29, 12.8],
        move: "arrive",
        delay: 2000,
        from: { x: "-6px" },
      },
      { id: "halo", box: [477.33, 224.4, 8, 8], move: "halo", delay: 3000, duration: 1300 },
      {
        id: "now",
        box: [477.33, 224.4, 8, 8],
        move: "arrive",
        delay: 2700,
        duration: 350,
        from: { scale: 0.4 },
      },
      {
        id: "matching",
        box: [502.48, 223.39, 211.19, 12.97],
        move: "arrive",
        delay: 2700,
        from: { x: "-6px" },
      },
    ],
  },
  // She spots a problem, writes the reminder, and you send it.
  "step-3": {
    file: "/images/steps/step-3.svg",
    viewBox: [874.17, 51.9, 321, 257],
    parts: [
      { id: "window", box: [875.17, 52.9, 319, 255] },
      { id: "typing", box: [890.67, 68.4, 58, 34], move: "typing", delay: 150, duration: 950 },
      { id: "dot-1", box: [905.67, 82.4, 6, 6], move: "dot", delay: 200, duration: 850 },
      { id: "dot-2", box: [916.67, 82.4, 6, 6], move: "dot", delay: 320, duration: 730 },
      { id: "dot-3", box: [927.67, 82.4, 6, 6], move: "dot", delay: 440, duration: 610 },
      { id: "message", box: [890.67, 68.4, 264, 56], move: "arrive", delay: 1050, from: { y: "8px" } },
      { id: "draft", box: [891.17, 136.9, 287, 87], move: "arrive", delay: 1700, from: { y: "8px" } },
      {
        id: "text-1",
        box: [907.35, 176, 246, 18],
        move: "type",
        delay: 2200,
        duration: 1000,
        ease: "steps(30)",
        group: "text",
      },
      {
        id: "text-2",
        box: [907.35, 194, 246, 18],
        move: "type",
        delay: 3200,
        duration: 800,
        ease: "steps(26)",
        group: "text",
      },
      { id: "reply", box: [1027.67, 236.4, 151, 36], move: "arrive", delay: 4400, from: { y: "8px" } },
      { id: "sent", box: [1042.05, 279.83, 135.45, 10.96], move: "arrive", delay: 5000 },
    ],
  },
};
