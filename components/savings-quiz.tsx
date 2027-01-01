"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import Link from "next/link"

import { gtmEvent } from "@/lib/gtm-client"

// Port of Digital Mastery Group's savings quiz (savings-quiz.html, Dec 2026):
// same questions, wording and branching, rebuilt as a page of the site so it
// sits inside the site's layout, Tag Manager and privacy choices.

/* ---- Settings ---- */
// Receives each lead and emails it to zacdermody@schedulingwiz.com.
// Run by Digital Mastery Group. Empty string = nothing is sent.
const ENDPOINT = "https://digitalmasterygroup.com/schedwiz-quiz-api/lead"
const BOOK_URL = "/book"
const SAVING_RATE = 0.5 // "about half of what you pay now"
// Below this yearly spend there's no dollar estimate: the visitor is asked to
// book a call for a quote instead.
const MIN_SPEND_FOR_ESTIMATE = 20000
// The estimate only shows for these answers.
const BIG_VENDORS = ["QGenda", "Lightning Bolt (PerfectServe)"]
/* ------------------ */

type Key = "org_type" | "team_size" | "current_method" | "current_vendor" | "yearly_spend"
type Question = { key: Key; title: string; opts?: string[]; money?: boolean }

const QUESTIONS: Question[] = [
  { key: "org_type", title: "Where do you work?", opts: ["Hospital", "Clinic or private practice", "Residency or fellowship program", "Other"] },
  { key: "team_size", title: "How many physicians or residents do you schedule?", opts: ["Under 20", "20 to 50", "51 to 150", "More than 150"] },
  { key: "current_method", title: "How do you build schedules today?", opts: ["Scheduling software", "Spreadsheets (Excel or Google Sheets)", "By hand, without spreadsheets or software", "Other"] },
  { key: "current_vendor", title: "Which scheduling software do you use?", opts: ["QGenda", "Lightning Bolt (PerfectServe)", "Amion", "Other"] },
  { key: "yearly_spend", title: "About how much does your organization spend on scheduling software each year?", money: true },
]

const MANUAL = ["Spreadsheets (Excel or Google Sheets)", "By hand, without spreadsheets or software"]

type Answers = Partial<Record<Key, string | number | null>>
type Stage = "intro" | "question" | "contact" | "result"
type Result = { kind: "amount"; saving: number } | { kind: "manual" } | { kind: "unknown" }

const isBigVendor = (a: Answers) =>
  a.current_method === "Scheduling software" && BIG_VENDORS.includes(String(a.current_vendor))

// A dollar estimate only for big-vendor users who spend at least MIN_SPEND_FOR_ESTIMATE.
const showsEstimate = (a: Answers) =>
  isBigVendor(a) && typeof a.yearly_spend === "number" && a.yearly_spend >= MIN_SPEND_FOR_ESTIMATE

const inputClass =
  "mb-4 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3.5 text-base text-white placeholder:text-white/40 focus:border-[#D9B868] focus:outline-none"

export function SavingsQuiz() {
  const [stage, setStage] = useState<Stage>("intro")
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [spend, setSpend] = useState("")
  const [spendErr, setSpendErr] = useState(false)
  const [formErr, setFormErr] = useState(false)
  const [result, setResult] = useState<Result | null>(null)
  const spendRef = useRef<HTMLInputElement>(null)
  const nameRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (stage === "contact") nameRef.current?.focus()
  }, [stage])

  const q = QUESTIONS[index]
  useEffect(() => {
    if (stage === "question" && q?.money) spendRef.current?.focus()
  }, [stage, q])

  function advance(from: number, a: Answers) {
    let i = from + 1
    if (i === 3 && a.current_method !== "Scheduling software") {
      a = { ...a, current_vendor: null, yearly_spend: null }
      i = QUESTIONS.length
    }
    if (i === 4 && !isBigVendor(a)) {
      a = { ...a, yearly_spend: null }
      i = QUESTIONS.length
    }
    setAnswers(a)
    if (i < QUESTIONS.length) {
      setIndex(i)
      return
    }
    setStage("contact")
  }

  function choose(opt: string) {
    advance(index, { ...answers, [q.key]: opt })
  }

  function submitSpend() {
    const n = parseInt(spend.replace(/[^0-9]/g, ""), 10)
    if (!n || n < 100 || n > 100000000) {
      setSpendErr(true)
      return
    }
    setSpendErr(false)
    advance(index, { ...answers, yearly_spend: n })
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const field = (k: string) => String(data.get(k) ?? "").trim()
    const name = field("name")
    const email = field("email")
    const org = field("organization")
    if (!name || !org || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setFormErr(true)
      return
    }
    setFormErr(false)
    if (field("website")) return // honeypot

    const spendValue = typeof answers.yearly_spend === "number" ? answers.yearly_spend : null
    const saving = showsEstimate(answers) && spendValue ? Math.round(spendValue * SAVING_RATE) : null
    const lead = {
      name,
      email,
      organization: org,
      org_type: answers.org_type ?? null,
      team_size: answers.team_size ?? null,
      current_method: answers.current_method ?? null,
      current_vendor: answers.current_vendor ?? null,
      yearly_spend: spendValue,
      estimated_saving: saving,
      page: window.location.href,
      submitted_at: new Date().toISOString(),
    }
    if (ENDPOINT) {
      try {
        fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=UTF-8" },
          body: JSON.stringify(lead),
          keepalive: true,
        }).catch(() => {})
      } catch {
        /* the visitor still sees their result */
      }
    }
    gtmEvent("savings_quiz_submit", { org_type: answers.org_type, team_size: answers.team_size })

    if (saving) setResult({ kind: "amount", saving })
    else if (MANUAL.includes(String(answers.current_method))) setResult({ kind: "manual" })
    else setResult({ kind: "unknown" })
    setStage("result")
  }

  const hasEstimate = showsEstimate(answers)

  return (
    <div className="rounded-[20px] border border-white/[0.12] bg-[#121a30]/90 px-6 py-8 text-white shadow-[0_30px_70px_-40px_rgba(0,0,0,0.6)] backdrop-blur-sm sm:px-9 sm:py-10">
      {stage === "intro" && (
        <section>
          <h1 className="mb-3.5 text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[34px]">
            See how much you could save on physician scheduling
          </h1>
          <p className="mb-7 text-base leading-relaxed text-white/70">
            Answer a few quick questions. If you&apos;re with one of the big scheduling vendors today, you&apos;ll see
            an estimate of what you could save.
          </p>
          <button
            type="button"
            className="btn-gold rounded-full px-7 py-3.5 text-[15px] font-semibold text-navy-950"
            onClick={() => {
              gtmEvent("savings_quiz_start")
              setIndex(0)
              setStage("question")
            }}
          >
            Start
          </button>
        </section>
      )}

      {stage === "question" && q && (
        <section>
          <div className="mb-3.5 text-[13px] text-white/70">Question {index + 1}</div>
          <div className="mb-7 h-1 overflow-hidden rounded bg-white/[0.12]">
            <i
              className="block h-full bg-gradient-to-r from-[#FFE599] to-[#D9B868] transition-[width] duration-300"
              style={{ width: `${(index / QUESTIONS.length) * 100}%` }}
            />
          </div>
          <h2 className="mb-5 text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] sm:text-2xl">{q.title}</h2>

          {q.money ? (
            <div>
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-3.5 text-white/60">$</span>
                <input
                  ref={spendRef}
                  value={spend}
                  onChange={(e) => setSpend(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      submitSpend()
                    }
                  }}
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="e.g. 40,000"
                  aria-label="Yearly scheduling software cost in US dollars"
                  className={`${inputClass} pl-8`}
                />
              </div>
              {spendErr && (
                <div className="-mt-1.5 mb-3.5 text-sm text-[#ff9b9b]">
                  Enter a yearly amount in dollars, or choose &quot;I&apos;m not sure&quot;.
                </div>
              )}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  className="btn-gold rounded-full px-7 py-3.5 text-[15px] font-semibold text-navy-950"
                  onClick={submitSpend}
                >
                  Next
                </button>
                <button
                  type="button"
                  className="px-1.5 py-3.5 text-sm text-white/70 underline hover:text-white"
                  onClick={() => advance(index, { ...answers, yearly_spend: null })}
                >
                  I&apos;m not sure
                </button>
              </div>
            </div>
          ) : (
            <div className="grid gap-2.5">
              {q.opts!.map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => choose(o)}
                  className="w-full rounded-xl border border-white/[0.12] bg-white/[0.04] px-[18px] py-[15px] text-left text-base font-medium text-white transition-colors hover:border-[#D9B868] hover:bg-[#D9B868]/10 focus-visible:border-[#D9B868] focus-visible:bg-[#D9B868]/10 focus-visible:outline-none"
                >
                  {o}
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {stage === "contact" && (
        <section>
          <div className="mb-3.5 text-[13px] text-white/70">Last step</div>
          <div className="mb-7 h-1 overflow-hidden rounded bg-white/[0.12]">
            <i className="block h-full w-full bg-gradient-to-r from-[#FFE599] to-[#D9B868]" />
          </div>
          <h2 className="mb-5 text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] sm:text-2xl">
            {hasEstimate ? "Your estimate is ready. Who is it for?" : "Almost done. Who should we contact about pricing?"}
          </h2>
          <form onSubmit={onSubmit} noValidate>
            <label htmlFor="sq-name" className="mb-1.5 block text-sm font-medium">Name</label>
            <input ref={nameRef} id="sq-name" name="name" autoComplete="name" required className={inputClass} />
            <label htmlFor="sq-email" className="mb-1.5 block text-sm font-medium">Work email</label>
            <input id="sq-email" name="email" type="email" autoComplete="email" required className={inputClass} />
            <label htmlFor="sq-org" className="mb-1.5 block text-sm font-medium">Organization</label>
            <input id="sq-org" name="organization" autoComplete="organization" required className={inputClass} />
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label htmlFor="sq-website">Website</label>
              <input id="sq-website" name="website" tabIndex={-1} autoComplete="off" />
            </div>
            {formErr && (
              <div className="-mt-1.5 mb-3.5 text-sm text-[#ff9b9b]">
                Please fill in your name, a valid work email and your organization.
              </div>
            )}
            <button type="submit" className="btn-gold rounded-full px-7 py-3.5 text-[15px] font-semibold text-navy-950">
              {hasEstimate ? "See my estimate" : "See next steps"}
            </button>
            <div className="mt-5 text-[13px] text-white/70">
              We only use your details to follow up about scheduling and pricing.
            </div>
          </form>
        </section>
      )}

      {stage === "result" && result && (
        <section>
          {result.kind === "amount" && (
            <>
              <h2 className="mb-5 text-[22px] font-semibold tracking-[-0.02em] sm:text-2xl">Your estimate</h2>
              <div className="mb-2.5 text-[36px] font-bold tracking-[-0.03em] text-[#FFE599] sm:text-[44px]">
                ${result.saving.toLocaleString("en-US")} a year
              </div>
              <p className="mb-7 text-base leading-relaxed text-white/70">
                This assumes Scheduling Wizard costs about half of what you pay now, which is our typical price against
                big scheduling vendors. Your exact price depends on your scheduling rules, and we confirm it on a call.
              </p>
            </>
          )}
          {result.kind === "unknown" && (
            <>
              <h2 className="mb-5 text-[22px] font-semibold tracking-[-0.02em] sm:text-2xl">Get a quote for your team</h2>
              <p className="mb-7 text-base leading-relaxed text-white/70">
                Every program has its own scheduling rules, so the quickest way to a real number is a short call. Walk
                us through how you schedule today and we&apos;ll quote a price you can compare.
              </p>
            </>
          )}
          {result.kind === "manual" && (
            <>
              <h2 className="mb-5 text-[22px] font-semibold tracking-[-0.02em] sm:text-2xl">
                Let&apos;s take scheduling off your plate
              </h2>
              <p className="mb-7 text-base leading-relaxed text-white/70">
                Building schedules by hand takes time every month. Book a short call, walk us through your rules and
                we&apos;ll quote a price you can compare with what it costs you today.
              </p>
            </>
          )}
          <Link
            href={BOOK_URL}
            className="btn-gold inline-flex rounded-full px-7 py-3.5 text-[15px] font-semibold text-navy-950"
          >
            Schedule a call
          </Link>
          <div className="mt-5 text-[13px] text-white/70">
            We build your call, clinic and block schedules for you. Backed by Y Combinator.
          </div>
        </section>
      )}
    </div>
  )
}
