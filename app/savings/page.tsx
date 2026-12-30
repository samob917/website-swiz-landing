import type { Metadata } from "next"

import { SavingsQuiz } from "@/components/savings-quiz"

// Google Ads landing page: a short quiz that estimates savings for teams on the
// big scheduling vendors and invites everyone else to book a call. Built from
// the quiz Digital Mastery Group supplied (Dec 2026). Not indexed and not in
// the sitemap: it is reached from ads, not search.

export const metadata: Metadata = {
  title: "Scheduling Savings Estimate | Scheduling Wizard",
  description:
    "Answer a few quick questions to see how much you could save on physician scheduling.",
  alternates: { canonical: "/savings" },
  robots: { index: false, follow: true },
}

export default function SavingsPage() {
  return (
    <section className="hero-background min-h-screen pt-28 pb-20 sm:pt-32">
      <div className="relative z-10 mx-auto max-w-[620px] px-4 sm:px-6">
        <SavingsQuiz />
      </div>
    </section>
  )
}
