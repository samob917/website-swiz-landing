"use client"

import Image from "next/image"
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
    <section className="hero-background relative overflow-hidden border-t border-yellow-500/20">
      <Image src="/emblem.png" alt="" width={171} height={356} aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-auto -translate-x-1/2 -translate-y-1/2 opacity-[0.05]" />
      <div className="relative z-10 mx-auto max-w-3xl px-5 py-24 text-center sm:px-6 sm:py-32 lg:px-8">
        <Image src="/emblem.png" alt="" width={171} height={356} className="emblem-glow mx-auto h-14 w-auto" />
        <h2 className="mt-8 text-3xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
          Want us to build <span className="text-gradient-gold">your schedules?</span>
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-white/55 sm:text-lg">
          Tell us how your schedules work and we will build them for you.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={BOOK_URL}
            className="btn-gold group inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-semibold text-navy-950 sm:w-auto"
          >
            Schedule a call
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex w-full items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-7 py-3.5 text-[15px] font-semibold text-white transition hover:border-white/25 hover:bg-white/[0.08] sm:w-auto"
          >
            Send us a message
          </Link>
        </div>
      </div>
    </section>
  )
}
