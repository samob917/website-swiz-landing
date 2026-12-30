import type { Metadata } from "next"
import Link from "next/link"
import { Check, ChevronDown, Clock, Video } from "lucide-react"

import { CalendarSkeleton } from "@/components/calendar-skeleton"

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
      <section className="hero-background pt-28 pb-10 sm:pt-32 sm:pb-12">
        <div className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-6 lg:px-8">
          <h1 className="text-[2.1rem] font-semibold tracking-[-0.035em] text-white sm:text-5xl">
            Schedule a <span className="text-gradient-gold">Call</span>
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-[17px] leading-relaxed text-white/80 md:max-w-none md:whitespace-nowrap">
            Pick a time that suits you. <span className="text-[#E8DCC0]">Tell us how your schedules work and we will build them for you.</span>
          </p>
          <ul className="mx-auto mt-7 inline-flex flex-col gap-3 text-left text-[16px] leading-snug text-white/90 sm:text-[17px]">
            {[
              "Reasonable annual pricing, no added charge for schedule redrafts",
              "Call, clinic and block schedules built to your rules and requests",
              "Trusted by Yale, Mass\u00a0General, LA\u00a0General and 35+ departments",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-yellow-400" strokeWidth={3} />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/75">
            {[
              { t: "30 minutes", Icon: Clock },
              { t: "Video call", Icon: Video },
            ].map(({ t, Icon }) => (
              <li key={t} className="inline-flex items-center gap-2">
                <Icon className="h-4 w-4 text-white/50" strokeWidth={2} />
                {t}
              </li>
            ))}
          </ul>
          <a
            href="#calendar"
            className="group mt-7 inline-flex flex-col items-center gap-1 text-sm font-medium text-yellow-400 transition-colors hover:text-yellow-300"
          >
            Pick a time below
            <ChevronDown className="h-5 w-5 motion-safe:animate-bounce" strokeWidth={2.5} />
          </a>
        </div>
      </section>

      <section className="bg-ivory pb-16 pt-6 sm:pb-20 sm:pt-10">
        <div className="mx-auto max-w-5xl px-2 sm:px-6 lg:px-8">
          <div id="calendar" className="scroll-mt-24 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_70px_-40px_rgba(15,22,40,0.35)]">
            {/* The calendar itself is laid over this slot by <CalendlyHost /> in the
                root layout, already loaded, so it appears instantly. */}
            <div id="calendar-slot" data-ready="false" className="relative h-[832px] sm:h-[880px]">
              <CalendarSkeleton />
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
