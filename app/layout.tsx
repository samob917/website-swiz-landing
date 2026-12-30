import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { VercelAnalytics } from "@/components/vercel-analytics"
import site from "@/content/site.json"
import { PrivacyChoices } from "@/components/privacy-choices"
import { ThemeSwitcher } from "@/components/theme-switcher"
import { WandSparkles } from "@/components/wand-sparkles"
import { RouteProgress } from "@/components/route-progress"
import { CalendlyHost } from "@/components/calendly-host"
import { ScheduleACall } from "@/components/schedule-a-call"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://schedulingwiz.com"),
  title: "Physician & Residency Scheduling | Scheduling Wizard",
  description:
    "The first effective physician scheduling service. We build equitable block, clinic and call schedules for GME programs and provider groups.",
  alternates: {
    canonical: "./",
  },
  openGraph: {
    siteName: "Scheduling Wizard",
    type: "website",
    title: "Physician & Residency Scheduling | Scheduling Wizard",
    description:
      "The first effective physician scheduling service. We build equitable block, clinic and call schedules for GME programs and provider groups.",
    images: ["/logo.png"],
  },
  // Google Search Console, HTML-tag method. The same account also owns a
  // DNS TXT record at the registrar; either one verifies.
  verification: {
    google: "0A0tK0f6gUvfr20_CCjC8Jh5gj9PuvSP2izYLH_itpU",
  },
}

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Scheduling Wizard",
  url: "https://schedulingwiz.com",
  logo: "https://schedulingwiz.com/logo.png",
  description:
    "A team that builds block, clinic, call and ED shift schedules for GME programs, provider groups and private practices.",
  sameAs: [
    "https://www.linkedin.com/company/scheduling-wizard/",
    "https://www.ycombinator.com/companies/scheduling-wizard",
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {/* The booking calendar comes from Calendly; connect early so it opens fast. */}
        <link rel="preconnect" href="https://assets.calendly.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://calendly.com" />
        </head>
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <RouteProgress />
        <Navigation blogOn={site.blogLive === true || process.env.BLOG_LIVE === "true"} />
        <main className="flex-1">{children}</main>
        <ScheduleACall />
        <Footer />
        <PrivacyChoices />
        <WandSparkles />
        <CalendlyHost />
        {process.env.NODE_ENV !== "production" && <ThemeSwitcher />}
        <VercelAnalytics />
      </body>
    </html>
  )
}
