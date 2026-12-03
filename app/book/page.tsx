import type { Metadata } from "next"
import Link from "next/link"
import { Check } from "lucide-react"

import { RunDown } from "@/components/run-down"

// Every "Schedule a call" button on the site points here rather than straight
// at calendly.com, so the booking happens on our own page and Google Ads can
// count it (see components/calendly-host.tsx).

export const metadata: Metadata = {
  title: "Schedule a Call | Scheduling Wizard",
  description:
    "Book a call with Scheduling Wizard. Tell us how your schedules work and we will build them for you.",
  alternates: { canonical: "/book" },
  openGraph: {
    title: "Schedule a Call | Scheduling Wizard",
    description:
      "Book a call with Scheduling Wizard. Tell us how your schedules work and we will build them for you.",
    images: ["/logo.png"],
  },
}

export default function BookPage() {
  return (
    <>
      <RunDown to="calendar" offset={88} />
      <section className="hero-background pt-28 pb-10 sm:pt-32 sm:pb-12">
        <div className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-6 lg:px-8">
          <h1 className="text-[2.1rem] font-semibold tracking-[-0.035em] text-white sm:text-5xl">
            Schedule a <span className="text-gradient-gold">Call</span>
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-[17px] leading-relaxed text-white/80">
            Pick a time that suits you. Tell us how your schedules work and we will build them for you.
          </p>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/75">
            {["30 minutes", "Video call"].map((t) => (
              <li key={t} className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-yellow-400" strokeWidth={3} />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ivory pb-16 pt-6 sm:pb-20 sm:pt-10">
        <div className="mx-auto max-w-5xl px-2 sm:px-6 lg:px-8">
          <div id="calendar" className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_70px_-40px_rgba(15,22,40,0.35)]">
            {/* The calendar itself is laid over this slot by <CalendlyHost /> in the
                root layout, already loaded, so it appears instantly. */}
            <div id="calendar-slot" data-ready="false" className="relative" style={{ height: 760 }}>
              <div className="calendar-loader absolute inset-0 flex flex-col items-center justify-center gap-4">
                <span className="h-9 w-9 animate-spin rounded-full border-[3px] border-yellow-500/25 border-t-yellow-500" />
                <p className="text-sm font-medium text-slate-500">Loading calendar…</p>
              </div>
            </div>
          </div>
          <p className="mt-6 text-center text-[15px] text-slate-600">
            No time that works?{" "}
            <Link
              href="/contact"
              className="font-medium text-navy-950 underline decoration-yellow-500 underline-offset-4 transition-colors hover:text-yellow-700"
            >
              Send us a message
            </Link>{" "}
            instead.
          </p>
        </div>
      </section>
    </>
  )
}
