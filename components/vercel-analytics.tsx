"use client"

// Vercel Web Analytics: cookieless page-view counts. It runs under the same
// "Your privacy choices" switch as PostHog and Google, so a visitor who opts
// out (or sends Global Privacy Control) sends nothing.
import { Analytics } from "@vercel/analytics/next"
import { effectiveConsent } from "@/lib/consent"

export function VercelAnalytics() {
  return <Analytics beforeSend={(event) => (effectiveConsent() === "granted" ? event : null)} />
}
