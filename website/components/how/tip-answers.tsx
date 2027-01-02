import type { CSSProperties } from "react";
import { Marked } from "./marked";

/*
 * The parts marked `scene-part` move once when their tip opens (see `Scene` and
 * globals.css): bars grow, questions arrive one by one, the button is pressed.
 */
const after = (delay: number, more?: Record<string, string>) =>
  ({ "--delay": `${delay}ms`, "--duration": "650ms", ...more }) as CSSProperties;

const cash = [
  { month: "Jan", today: 42, hires: 42 },
  { month: "Feb", today: 46, hires: 39 },
  { month: "Mar", today: 44, hires: 33 },
  { month: "Apr", today: 52, hires: 35 },
  { month: "May", today: 57, hires: 31 },
  { month: "Jun", today: 64, hires: 34 },
];

function Key({ dot, children }: { dot: string; children: string }) {
  return (
    <span className="flex items-center gap-2 text-b3 text-grey-6">
      <span className={`size-2 rounded-full ${dot}`} />
      {children}
    </span>
  );
}

export function CashChart() {
  return (
    <figure>
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-b2 font-medium text-grey-8">
        Cash, next six months
        <span className="flex gap-4 font-normal">
          <Key dot="bg-blue-1">Today’s team</Key>
          <Key dot="bg-blue-5">With two hires</Key>
        </span>
      </figcaption>
      <div
        role="img"
        aria-label="Bar chart. With today’s team, cash grows each month. With two hires, it falls a little by June."
        className="mt-4 flex justify-between"
      >
        {cash.map(({ month, today, hires }, index) => (
          <div key={month} className="w-9 sm:w-10.75">
            <div className="flex h-16 items-end gap-0.75">
              <span
                data-move="grow-up"
                className="scene-part flex-1 rounded-t-sm bg-blue-1"
                style={{ height: today, ...after(250 + index * 60) }}
              />
              <span
                data-move="grow-up"
                className="scene-part flex-1 rounded-t-sm bg-blue-5"
                style={{ height: hires, ...after(330 + index * 60) }}
              />
            </div>
            <p className="mt-2 text-center text-cap text-grey-6">{month}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}

const budget = [
  { label: "Salaries", actual: 372, planned: 400, colour: "bg-blue-5" },
  { label: "Marketing", actual: 322, planned: 212, colour: "bg-warm-4" },
];

export function BudgetChart() {
  return (
    <figure>
      <figcaption className="flex items-center justify-between text-b2 font-medium text-grey-8">
        Actual against budget
        <span className="font-normal">
          <Key dot="bg-grey-3">Budget</Key>
        </span>
      </figcaption>
      <div
        role="img"
        aria-label="Salaries are just under budget. Marketing is well over budget."
        className="mt-4 space-y-3"
      >
        {budget.map(({ label, actual, planned, colour }, index) => (
          <div key={label} className="flex items-center text-b3 text-grey-8">
            <span className="w-22 shrink-0">{label}</span>
            <span className="flex-1 space-y-0.75">
              <span
                data-move="grow-right"
                className={`scene-part block h-1.5 rounded-[2px] ${colour}`}
                style={{ width: `${actual / 4.44}%`, ...after(250 + index * 180) }}
              />
              <span
                data-move="grow-right"
                className="scene-part block h-1.5 rounded-[2px] bg-grey-3"
                style={{ width: `${planned / 4.44}%`, ...after(330 + index * 180) }}
              />
            </span>
          </div>
        ))}
      </div>
    </figure>
  );
}

export function RemindersReady() {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-b2 font-medium text-grey-8">5 reminders ready</p>
        <p className="mt-1 text-b3 text-grey-6">Nothing is sent until you approve</p>
      </div>
      {/* Part of the picture, not a real button. */}
      <span
        data-move="press"
        style={after(700)}
        className="scene-part flex h-10 shrink-0 items-center rounded-full bg-brand-7 px-6 text-b2 font-medium text-white"
      >
        Approve
      </span>
    </div>
  );
}

const followUps = [
  "“Why did our expenses increase?”",
  "“[Which department] contributed most to the increase?”",
  "“What happens if we reduce those expenses [by 15%]?”",
  "“How would that affect our cash flow over the [next six months]?”",
  "“Prepare a [management report] showing your findings.”",
];

export function FollowUps() {
  return (
    <ol className="space-y-5 text-b3 text-grey-8 lg:text-b2">
      {followUps.map((question, index) => (
        <li
          key={question}
          data-move="arrive"
          style={after(150 + index * 130, { "--from": "0 10px" })}
          className="scene-part relative pl-6 before:absolute before:top-1.5 before:left-0 before:size-2 before:rounded-full before:bg-grey-3 not-last:after:absolute not-last:after:top-5 not-last:after:-bottom-4 not-last:after:left-[3.5px] not-last:after:w-px not-last:after:bg-grey-2 last:before:bg-brand-7 lg:before:top-2 lg:not-last:after:top-6"
        >
          <Marked>{question}</Marked>
        </li>
      ))}
    </ol>
  );
}
