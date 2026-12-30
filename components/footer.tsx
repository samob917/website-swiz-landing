import Link from "next/link"
import Image from "next/image"

import { PrivacyChoicesLink } from "@/components/privacy-choices-link"
import site from "@/content/site.json"

// The blog link only shows once the blog is switched on (or on a preview).
const BLOG_ON = site.blogLive === true || process.env.BLOG_LIVE === "true"

const COLUMNS = [
  {
    title: "Schedules",
    links: [
      { href: "/uses/block-schedule-software", label: "Block schedules" },
      { href: "/uses/residency-scheduling-software", label: "Clinic schedules" },
      { href: "/uses/on-call-scheduling-software", label: "Call schedules" },
      { href: "/uses", label: "All use cases" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/customers", label: "Customers" },
      { href: "/team", label: "Team" },
      { href: "/demo", label: "Demo" },
      ...(BLOG_ON ? [{ href: "/blog", label: "Blog" }] : []),
      { href: "/contact", label: "Contact" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="hero-background text-white">
      <div className="relative z-10 mx-auto max-w-6xl border-t border-white/[0.07] px-5 pb-8 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="group inline-flex items-center gap-2.5">
              <Image src="/emblem.png" alt="Scheduling Wizard" width={171} height={356} className="h-8 w-auto -translate-y-[3px] transition-transform duration-300 group-hover:-translate-y-[3px] group-hover:scale-105" />
              <span className="text-sm font-semibold tracking-[0.08em]">SCHEDULING <span className="text-yellow-500">WIZARD</span></span>
            </Link>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-white/70">
              Making your scheduling problems disappear. Call, clinic and block schedules, built for you.
            </p>
            <div className="mt-6 flex flex-col items-start gap-1.5 text-sm">
              <a href="mailto:founders@schedulingwiz.com" className="link-dark text-white/85">founders@schedulingwiz.com</a>
              <a href="tel:+13029321448" className="link-dark text-white/85">(302) 932-1448</a>
            </div>
            <a
              href="https://www.linkedin.com/company/scheduling-wizard/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Scheduling Wizard on LinkedIn"
              className="mt-6 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 transition hover:-translate-y-0.5 hover:border-yellow-500/60 hover:text-yellow-400 active:scale-90"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-yellow-400/90">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-dark text-[15px] text-white/80">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[13px] text-white/60 sm:flex-row">
          <span>&copy; {new Date().getFullYear()} Scheduling Wizard. All rights reserved.</span>
          <span className="flex items-center gap-4">
            <Link href="/privacy" className="link-dark">Privacy Policy</Link>
            <PrivacyChoicesLink className="transition hover:text-yellow-400">Your privacy choices</PrivacyChoicesLink>
          </span>
        </div>
      </div>
    </footer>
  )
}
