import { Check } from "lucide-react"

/**
 * The hero picture: a finished block schedule, the thing a program gets back.
 * Illustrative only; rows are generic residents, not anyone's real schedule.
 */

type Rot = "Wards" | "ICU" | "Clinic" | "Nights" | "Elective" | "Vacation"

const STYLE: Record<Rot, string> = {
  Wards: "bg-sky-50 text-sky-700 ring-sky-200/70",
  ICU: "bg-rose-50 text-rose-700 ring-rose-200/70",
  Clinic: "bg-emerald-50 text-emerald-700 ring-emerald-200/70",
  Nights: "bg-indigo-50 text-indigo-700 ring-indigo-200/70",
  Elective: "bg-amber-50 text-amber-700 ring-amber-200/70",
  Vacation: "bg-gray-50 text-gray-500 ring-gray-200 sched-vacation",
}

const SHORT: Record<Rot, string> = { Wards: "Ward", ICU: "ICU", Clinic: "Clin", Nights: "Night", Elective: "Elec", Vacation: "Vac" }

const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

const ROWS: { name: string; cells: Rot[] }[] = [
  { name: "PGY-1 · 01", cells: ["Wards", "ICU", "Clinic", "Nights", "Elective", "Wards"] },
  { name: "PGY-1 · 02", cells: ["ICU", "Clinic", "Wards", "Vacation", "Nights", "Elective"] },
  { name: "PGY-1 · 03", cells: ["Clinic", "Nights", "Elective", "Wards", "ICU", "Vacation"] },
  { name: "PGY-2 · 04", cells: ["Nights", "Wards", "ICU", "Elective", "Clinic", "ICU"] },
  { name: "PGY-2 · 05", cells: ["Elective", "Vacation", "Nights", "ICU", "Wards", "Clinic"] },
  { name: "PGY-3 · 06", cells: ["Wards", "Elective", "Vacation", "Clinic", "ICU", "Nights"] },
]

export function SchedulePreview() {
  return (
    <div className="relative mx-auto w-full max-w-[600px]">
      {/* Glow behind the card */}
      <div aria-hidden className="absolute -inset-10 -z-10 rounded-[3rem] bg-[radial-gradient(closest-side,rgba(250,204,21,0.22),transparent)] blur-2xl" />

      <div className="sched-card rounded-2xl bg-white p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-400">Internal Medicine</p>
            <p className="text-base font-semibold text-gray-900 sm:text-lg">Block Schedule</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Ready for review
          </span>
        </div>

        <div className="grid grid-cols-[4.6rem_repeat(6,minmax(0,1fr))] gap-1 text-[9px] sm:grid-cols-[5.5rem_repeat(6,minmax(0,1fr))] sm:gap-1.5 sm:text-[11px]">
          <div />
          {MONTHS.map((m) => (
            <div key={m} className="pb-1 text-center font-semibold text-gray-400">{m}</div>
          ))}
          {ROWS.map((row, r) => (
            <div key={row.name} className="contents">
              <div className="flex items-center truncate font-medium text-gray-500">{row.name}</div>
              {row.cells.map((c, i) => (
                <div
                  key={i}
                  style={{ animationDelay: `${300 + (r * 6 + i) * 35}ms` }}
                  className={`sched-cell flex h-6 items-center justify-center rounded-md font-semibold ring-1 ring-inset sm:h-8 ${STYLE[c]}`}
                >
                  <span className="sm:hidden">{SHORT[c]}</span>
                  <span className="hidden sm:inline">{c}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-gray-100 pt-3 text-[11px] text-gray-500 sm:text-xs">
          {["Duty hours within limits", "Every vacation request placed", "Clinic coverage met"].map((t) => (
            <span key={t} className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-emerald-600" strokeWidth={3} />
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Floating notes */}
      <div className="sched-float absolute -left-3 top-[58%] hidden rounded-xl bg-gray-900/90 px-3.5 py-2.5 text-xs text-white shadow-xl ring-1 ring-white/10 backdrop-blur md:block lg:-left-10">
        <p className="text-[10px] uppercase tracking-wider text-white/50">Built to</p>
        <p className="font-semibold">Your program&apos;s rules</p>
      </div>
      <div className="sched-float sched-float-2 absolute -bottom-12 -right-2 hidden rounded-xl bg-yellow-400 px-3.5 py-2.5 text-xs text-gray-900 shadow-xl md:block lg:-right-8">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-900/60">Delivered in</p>
        <p className="font-semibold">The format you already use</p>
      </div>
    </div>
  )
}
