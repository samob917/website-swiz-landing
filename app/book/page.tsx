import type { Metadata } from "next"
import Link from "next/link"

import { CalendlyInline } from "@/components/calendly-inline"

// Every "Schedule a call" button on the site points here rather than straight
// at calendly.com, so the booking happens on our own page and Google Ads can
// count it (see components/calendly-inline.tsx).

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
      <section className="hero-background medical-pattern pt-32 pb-12 sm:pt-40 sm:pb-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="hero-text text-4xl text-white sm:text-5xl">
            <span className="hero-text-bold hero-glow">Schedule a </span>
            <span className="hero-text-bold text-yellow-400">Call</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/60 sm:text-lg">
            Pick a time that suits you. Tell us how your schedules work and we
            will build them for you.
          </p>
        </div>
      </section>

      <section className="bg-white py-8 sm:py-12">
        <div className="mx-auto max-w-5xl px-2 sm:px-6 lg:px-8">
          <CalendlyInline />
          <p className="mt-6 text-center text-sm text-gray-500">
            No time that works?{" "}
            <Link
              href="/contact"
              className="underline underline-offset-2 transition-colors hover:text-gray-700"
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
