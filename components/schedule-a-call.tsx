"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight } from "lucide-react"

// Bookings happen on our own /book page (Calendly embedded) so that Google
// Ads can count a booked call as a conversion.
const BOOK_URL = "/book"

/**
 * Site-wide closing call to action, rendered above the footer on every page.
 *
 * Deliberately low-pressure: it states what we do and offers a conversation.
 * No countdown, no "limited spots". Someone who has read a 2,500-word post
 * about duty hours does not need to be pushed.
 */
export function ScheduleACall() {
  // Each use-case page closes with its own call to action, so a second one
  // directly beneath it was asking twice. Everywhere else this is the only one.
  const pathname = usePathname()
  if (pathname && /^\/uses\/[^/]+/.test(pathname)) return null
  // On the booking page itself, the calendar is the call to action.
  if (pathname === BOOK_URL) return null

  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="hero-background relative mx-auto max-w-6xl overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-20">
        <div aria-hidden className="hero-grid opacity-70" />
        <div aria-hidden className="absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-400/25 blur-3xl" />
        <div className="relative z-10">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            Want us to build your schedules?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-white/60 sm:text-lg">
            Tell us how your schedules work and we will build them for you.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={BOOK_URL}
              className="btn-gold group inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-gray-950 sm:w-auto sm:text-base"
            >
              Schedule a call
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10 sm:w-auto sm:text-base"
            >
              Send us a message
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
