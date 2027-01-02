import { Flag } from "@/components/ui/flag";
import { Icon } from "@/components/ui/icon";
import { LogoMark } from "@/components/ui/logo";
import type { SpecialistId } from "@/lib/accountants";
import { Face, type Person } from "./face";
import { at } from "./play";

/** Pictures are 300 wide on phones and tablets, and larger on a wide screen. */
const panel = "rounded-[20px] bg-white text-b3 text-grey-8 xl:rounded-3xl";

function Note({
  face,
  name,
  role,
  look,
  delay,
  children,
}: {
  face: Person;
  name: string;
  role: string;
  look: string;
  delay: number;
  children: string;
}) {
  return (
    <div
      data-move="arrive"
      style={at(delay, { from: "0 14px", duration: 600 })}
      className={`scene-part mt-2 flex gap-2.5 rounded-[20px] p-3 pr-4 text-white xl:mt-3 xl:gap-3.5 xl:p-4 xl:pr-5 ${look}`}
    >
      <Face name={face} size={48} className="size-9 rounded-full xl:size-12" />
      <div className="text-b3">
        <p className="flex gap-2">
          <span className="font-medium">{name}</span>
          <span className="text-white/75">{role}</span>
        </p>
        <p className="mt-0.5 xl:mt-1.5 xl:text-b2">{children}</p>
      </div>
    </div>
  );
}

function Accountant() {
  return (
    <div className="w-75 xl:w-98">
      <div className={`${panel} p-4 xl:px-5.5 xl:py-5`}>
        <p className="flex items-center justify-between border-b border-grey-2 pb-3 xl:pb-3.5">
          <span className="font-medium xl:text-b2">Bank reconciliation</span> June
        </p>
        {[
          ["Bank statement", "4,820,000.00"],
          ["Your books", "4,870,000.00"],
        ].map(([name, amount]) => (
          <p key={name} className="mt-2.5 flex justify-between xl:mt-3.5">
            <span className="text-grey-6">{name}</span>
            <span className="font-medium">{amount}</span>
          </p>
        ))}
        <p className="mt-2.5 flex items-center justify-between font-medium xl:mt-3.5">
          Difference
          <span data-move="arrive" style={at(350)} className="scene-part text-warm-6 xl:text-b2">
            50,000.00
          </span>
        </p>
      </div>
      <Note face="ngozi" name="Ngozi Eze" role="Your accountant" look="bg-[#12336e]" delay={800}>
        One transfer was posted twice. I’ve corrected it.
      </Note>
    </div>
  );
}

function Cfo() {
  return (
    <div className="w-75 xl:w-104">
      <div className={`${panel} p-4 xl:px-5.5 xl:pt-5 xl:pb-4.5`}>
        <p className="flex items-center justify-between">
          <span className="font-medium xl:text-b2">Cash if we open in Accra</span> 12 months
        </p>
        <div className="relative mt-3 xl:mt-4">
          <svg viewBox="0 0 372 168" className="block w-full overflow-visible fill-none">
            <path d="M0 23.5H372M0 71.5H372M0 119.5H372M0 167.5H372" className="stroke-grey-1" />
            <path d="M0 92 372 64" strokeDasharray="6 6" className="stroke-grey-4 stroke-2" />
            <path
              d="M0 92.5C40 92.5 62 138.5 110 142.5C158 146.5 176 96.5 217 76.5C262 54.5 310 30.5 372 12.5"
              pathLength={1}
              data-move="draw"
              style={at(300, { duration: 1400 })}
              className="scene-part stroke-warm-5 stroke-3"
            />
            <circle
              cx="217"
              cy="76"
              r="7"
              data-move="arrive"
              style={at(1200, { from: "0 0" })}
              className="scene-part fill-warm-5 stroke-white stroke-[2.5]"
            />
          </svg>
          <span
            data-move="arrive"
            style={at(1350, { from: "0 6px" })}
            className="scene-part absolute top-[55%] right-0 rounded-[10px] bg-warm-9 px-2.5 py-1.25 text-cap font-medium text-white"
          >
            Pays back from month 7
          </span>
        </div>
        <p className="mt-2.5 flex justify-between text-cap text-grey-6 xl:mt-4">
          {["Jan", "Mar", "May", "Jul", "Sep", "Nov"].map((month) => (
            <span key={month}>{month}</span>
          ))}
        </p>
      </div>
      <Note face="tunde" name="Tunde Bello" role="Your CFO" look="bg-warm-9" delay={1700}>
        Yes, you can. Keep three months of cash aside first.
      </Note>
    </div>
  );
}

const places = [
  { flag: "ca", name: "Canada", tax: "GST", status: "Registered", look: "bg-brand-1 text-brand-7" },
  { flag: "us", name: "Texas", tax: "Sales tax", status: "Register now", look: "bg-yellow-1 text-warm-9" },
  { flag: "us", name: "Ohio", tax: "Sales tax", status: "Not needed yet", look: "bg-grey-1 text-grey-6" },
];

function Tax() {
  return (
    <div className="w-75 space-y-2 text-b3 xl:w-98 xl:space-y-3">
      <p className="ml-auto w-62.5 rounded-[20px] rounded-br-md bg-brand-7 px-3.5 py-2.5 text-white xl:w-67 xl:px-4.5 xl:py-3">
        We sell in Canada and the United States. Where must we register?
      </p>
      {places.map(({ flag, name, tax, status, look }, index) => (
        <div
          key={name}
          data-move="arrive"
          style={at(450 + index * 180, { from: "0 14px", duration: 600 })}
          className="scene-part flex items-center gap-2.5 rounded-[20px] bg-white p-3 xl:gap-3.5 xl:p-3.5 xl:pr-4"
        >
          <Flag code={flag} className="size-9 rounded-full xl:size-11" />
          <div className="flex-1">
            <p className="font-medium text-grey-8 xl:text-b2">{name}</p>
            <p className="text-grey-6 xl:mt-0.5">{tax}</p>
          </div>
          <span
            data-move="arrive"
            style={at(950 + index * 180, { from: "0 0", scale: 0.8 })}
            className={`scene-part rounded-full px-3 py-1.25 font-medium ${look}`}
          >
            {status}
          </span>
        </div>
      ))}
    </div>
  );
}

const staff: { name: Person; isNew: boolean }[] = [
  { name: "bisi", isNew: false },
  { name: "sade", isNew: true },
  { name: "emeka", isNew: true },
];

function Payroll() {
  return (
    <div className="flex items-center gap-3.5 xl:gap-4">
      <div className={`${panel} w-52.5 p-3.5 xl:w-82.5 xl:px-5.5 xl:py-5`}>
        <p className="font-medium xl:text-b2">January payroll</p>
        <p className="text-grey-6 xl:mt-0.5">15 people, 2 new starters</p>
        <p className="mt-2.5 text-grey-6 xl:mt-5">Net pay</p>
        <p className="text-b1 font-medium whitespace-nowrap xl:mt-0.5 xl:text-s2">NGN 5,319,600.00</p>
        <div className="mt-2.5 space-y-2.5 border-t border-grey-2 pt-2.5 xl:mt-3.5 xl:space-y-3.5 xl:pt-3.5">
          {[
            ["Gross pay", "6,480,000.00"],
            ["PAYE", "642,000.00"],
            ["Pension", "518,400.00"],
          ].map(([name, amount]) => (
            <p key={name} className="flex justify-between">
              <span className="text-grey-6">{name}</span>
              <span className="font-medium">{amount}</span>
            </p>
          ))}
        </div>
        <p
          data-move="press"
          style={at(1300, { duration: 400 })}
          className="scene-part mt-3 rounded-full bg-brand-5 py-3 text-center font-medium text-white xl:mt-3.5"
        >
          Approve payroll
        </p>
      </div>
      <div className="space-y-4">
        {staff.map(({ name, isNew }, index) => (
          <div
            key={name}
            data-move="arrive"
            style={at(250 + index * 180, { from: "14px 0", duration: 600 })}
            className="scene-part relative"
          >
            <Face name={name} size={104} className="size-18 rounded-[20px] border-3 border-white xl:size-26 xl:rounded-[28px]" />
            {isNew ? (
              <span className="absolute -right-2 -bottom-1.5 rounded-full bg-warm-9 px-2.5 py-1 text-cap font-medium text-white">
                New
              </span>
            ) : (
              <span className="absolute -right-2 -bottom-1.5 flex size-6.5 items-center justify-center rounded-full bg-white text-brand-5">
                <Icon name="tick-solid" size={26} />
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const papers = ["Trial balance", "Bank letters", "Fixed assets", "Payables", "Payroll"];
const paper =
  "scene-part flex h-12 items-center gap-2 rounded-xl px-3 font-medium xl:h-26 xl:flex-col xl:items-start xl:justify-between xl:rounded-2xl xl:pt-3.5 xl:pb-3";

function Audit() {
  return (
    <div className="flex w-75 flex-col items-center xl:w-103">
      <div className={`${panel} w-full p-3.5 xl:p-5`}>
        <p className="flex items-center justify-between">
          <span className="font-medium xl:text-b2">Audit file 2026</span> 5 of 6 ready
        </p>
        <div className="mt-3.5 grid grid-cols-2 gap-2 xl:mt-4 xl:grid-cols-3 xl:gap-3">
          {papers.map((name, index) => (
            <p
              key={name}
              data-move="arrive"
              style={at(200 + index * 130, { from: "0 10px" })}
              className={`${paper} bg-[#eef8f7]`}
            >
              <Icon name="document-solid" size={28} className="size-5 text-[#2b8a84] xl:size-7" />
              {name}
            </p>
          ))}
          <p
            data-move="arrive"
            style={at(900, { from: "0 0" })}
            className={`${paper} border-[1.5px] border-dashed border-warm-6 text-warm-7`}
          >
            <Icon name="plus-24" size={28} className="size-5 text-warm-6 xl:size-7" />
            Lease
          </p>
        </div>
      </div>
      <p
        data-move="arrive"
        style={at(1250, { from: "0 14px", duration: 600 })}
        className="scene-part mt-2 flex w-full items-center gap-2.5 rounded-[20px] bg-[#06383d] p-3 text-b3 font-medium text-white xl:mt-3 xl:w-auto xl:gap-3 xl:rounded-full xl:pr-5"
      >
        <Face name="kemi" size={36} className="size-9 rounded-full" />
        <span className="max-w-47 xl:max-w-none">Kemi has asked the landlord for the lease</span>
      </p>
    </div>
  );
}

/** Where each old program sits in a picture 412 by 284: the middle of its card, from the top. */
const programs = [
  { name: "QuickBooks", y: 28 },
  { name: "Sage", y: 104 },
  { name: "Zoho", y: 180 },
  { name: "Spreadsheets", y: 256 },
];

/** Everything is placed in percent, so the picture keeps its shape at both sizes. */
function Setup() {
  return (
    <div className="flex flex-col items-center gap-6 text-b3 font-medium xl:gap-7">
      <div className="relative h-53.5 w-73 xl:h-71 xl:w-103">
        <svg viewBox="0 0 412 284" preserveAspectRatio="none" className="absolute inset-0 size-full fill-none stroke-warm-7">
          {programs.map(({ name, y }, index) => (
            <path
              key={name}
              d={`M164 ${y}C234 ${y} 224 142 294 142`}
              vectorEffect="non-scaling-stroke"
              pathLength={1}
              data-move="draw"
              style={at(250 + index * 150, { duration: 900 })}
              className="scene-part stroke-[1.5]"
            />
          ))}
        </svg>
        {programs.map(({ name, y }) => (
          <p
            key={name}
            style={{ top: `${(y / 284) * 100}%` }}
            className="absolute left-0 flex h-11.5 w-31 -translate-y-1/2 items-center rounded-[14px] bg-white px-3.5 text-grey-8 xl:h-14 xl:w-41 xl:rounded-[18px] xl:px-5 xl:text-b2"
          >
            {name}
            <span className="absolute top-1/2 -right-1 size-2 -translate-y-1/2 rounded-full bg-warm-7" />
          </p>
        ))}
        <span className="absolute top-1/2 right-0 flex size-23 -translate-y-1/2 items-center justify-center rounded-3xl bg-white xl:size-29.5 xl:rounded-[32px]">
          <span data-move="arrive" style={at(1100, { from: "0 0", scale: 0.85 })} className="scene-part">
            <LogoMark id="setup-mark" className="size-12.5 xl:size-16" />
          </span>
        </span>
      </div>
      <p
        data-move="arrive"
        style={at(1500, { from: "0 14px", duration: 600 })}
        className="scene-part flex items-center gap-2.5 rounded-full bg-warm-9 py-3 pr-5 pl-3.5 text-white"
      >
        <svg viewBox="0 0 20 20" className="size-5.5 fill-none">
          <circle cx="10" cy="10" r="8.33" className="fill-white" />
          <path d="m6.5 10.2 2.4 2.4 4.7-4.9" strokeLinecap="round" strokeLinejoin="round" className="stroke-warm-9 stroke-[1.4]" />
        </svg>
        Opening balances match
      </p>
    </div>
  );
}

/** The picture in each card, and what it shows for people who cannot see it. */
export const scenes: Record<SpecialistId, { label: string; Art: () => React.JSX.Element }> = {
  accountant: {
    label: "A bank reconciliation 50,000.00 apart, and a note from Ngozi Eze, your accountant, who has corrected it",
    Art: Accountant,
  },
  cfo: {
    label: "A 12-month cash forecast for opening in Accra that pays back from month 7, with advice from Tunde Bello, your CFO",
    Art: Cfo,
  },
  tax: {
    label: "Where to register for tax: registered in Canada, register now in Texas, not needed yet in Ohio",
    Art: Tax,
  },
  payroll: {
    label: "January payroll for 15 people, two of them new: net pay NGN 5,319,600.00, ready to approve",
    Art: Payroll,
  },
  audit: {
    label: "An audit file for 2026 with five of six documents ready. Kemi has asked the landlord for the lease",
    Art: Audit,
  },
  setup: {
    label: "Records moving from QuickBooks, Sage, Zoho and spreadsheets into Tax GO, with matching opening balances",
    Art: Setup,
  },
};
