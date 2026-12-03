"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Check } from "lucide-react"

/**
 * Scroll story: a messy schedule that settles, cell by cell, into a finished
 * year as the reader scrolls. It shows the before and after only, never how.
 * Rows are generic; nothing here is a real program's schedule.
 */

type Rot = "Wards" | "ICU" | "Clinic" | "Nights" | "Elective" | "Vacation"
const COLORS: Record<Rot, string> = {
  Wards: "bg-sky-100 text-sky-800",
  ICU: "bg-rose-100 text-rose-800",
  Clinic: "bg-emerald-100 text-emerald-800",
  Nights: "bg-indigo-100 text-indigo-800",
  Elective: "bg-amber-100 text-amber-800",
  Vacation: "bg-slate-100 text-slate-500",
}
const ORDER: Rot[] = ["Wards", "ICU", "Clinic", "Nights", "Elective", "Wards", "Clinic", "ICU", "Elective", "Nights", "Vacation", "Wards"]
const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"]
const ROWS = 7

// Deterministic pseudo-random so server and client render the same mess.
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

const STEPS = [
  { title: "Every year, it starts like this.", body: "Rules, requests, leave and coverage, all pulling in different directions." },
  { title: "Then it comes together.", body: "Piece by piece, everything finds its place." },
  { title: "Finished. Balanced. Yours.", body: "A complete schedule, ready for your review." },
]

export function ScheduleStory() {
  const ref = useRef<HTMLDivElement | null>(null)
  const [p, setP] = useState(0)

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) { setP(1); return }
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = ref.current
        if (!el) return
        const r = el.getBoundingClientRect()
        const total = r.height - window.innerHeight
        setP(Math.min(1, Math.max(0, -r.top / total)))
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const cells = useMemo(() => {
    const out = []
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < 12; c++) {
        const i = r * 12 + c
        out.push({
          r, c, i,
          rot: ORDER[(c + r * 5) % ORDER.length],
          settleAt: 0.22 + rand(i + 1) * 0.5,
          dx: Math.round((rand(i + 7) - 0.5) * 70),
          dy: Math.round((rand(i + 13) - 0.5) * 50),
          deg: Math.round((rand(i + 21) - 0.5) * 24),
          conflict: rand(i + 31) < 0.28,
          empty: rand(i + 41) < 0.18,
        })
      }
    }
    return out
  }, [])

  const step = p < 0.28 ? 0 : p < 0.74 ? 1 : 2
  const done = p >= 0.78

  return (
    <section ref={ref} className="hero-background relative h-[260vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-[22rem_1fr] lg:gap-14 lg:px-8">
          {/* Caption */}
          <div className="relative min-h-[9.5rem] text-center lg:text-left">
            {STEPS.map((s, i) => (
              <div
                key={s.title}
                className={`absolute inset-x-0 top-0 transition-all duration-700 ${step === i ? "translate-y-0 opacity-100" : i < step ? "-translate-y-4 opacity-0" : "translate-y-4 opacity-0"}`}
              >
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-yellow-400/90">{String(i + 1).padStart(2, "0")} / 03</p>
                <h2 className="mt-3 text-[1.85rem] font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-[2.4rem]">{s.title}</h2>
                <p className="mt-3 text-[17px] leading-relaxed text-white/75">{s.body}</p>
              </div>
            ))}
          </div>

          {/* Schedule */}
          <div className={`relative rounded-2xl bg-white p-3 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/10 transition-shadow duration-700 sm:p-5 ${done ? "story-done" : ""}`}>
            <div className="mb-3 flex items-center justify-between sm:mb-4">
              <p className="text-sm font-semibold text-slate-900 sm:text-base">Block Schedule <span className="font-normal text-slate-400">· Academic year</span></p>
              <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold transition-all duration-500 ${done ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200" : "bg-rose-50 text-rose-600 ring-1 ring-rose-200"}`}>
                {done ? <><Check className="h-3.5 w-3.5" strokeWidth={3} /> Finished</> : <>In progress</>}
              </span>
            </div>
            <div className="grid grid-cols-6 gap-1 sm:grid-cols-12 sm:gap-1.5">
              {MONTHS.map((m, c) => (
                <div key={m} className={`pb-1 text-center text-[10px] font-semibold text-slate-400 sm:text-[11px] ${c >= 6 ? "hidden sm:block" : ""}`}>{m}</div>
              ))}
              {cells.map((cell) => {
                const settled = p >= cell.settleAt
                const hideMobile = cell.c >= 6 ? "hidden sm:flex" : "flex"
                return (
                  <div
                    key={cell.i}
                    style={{
                      transform: settled ? "none" : `translate(${cell.dx}px, ${cell.dy}px) rotate(${cell.deg}deg)`,
                      transitionDelay: `${(cell.i % 12) * 12}ms`,
                    }}
                    className={`${hideMobile} h-7 items-center justify-center rounded-md text-[9px] font-semibold transition-all duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] sm:h-9 sm:text-[11px] ${
                      settled
                        ? COLORS[cell.rot]
                        : cell.empty
                          ? "border border-dashed border-slate-300 bg-transparent text-transparent"
                          : cell.conflict
                            ? "bg-rose-500/90 text-white"
                            : `${COLORS[cell.rot]} opacity-60`
                    }`}
                  >
                    {settled ? cell.rot : cell.empty ? "" : cell.conflict ? "Conflict" : cell.rot}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="absolute inset-x-0 bottom-8 z-10 mx-auto h-px w-40 bg-white/15">
          <div className="h-px bg-yellow-500 transition-[width] duration-150" style={{ width: `${p * 100}%` }} />
        </div>
      </div>
    </section>
  )
}
