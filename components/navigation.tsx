"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { ArrowRight, Menu, X } from "lucide-react"

const LINKS = [
  { href: "/uses", label: "Use Cases" },
  { href: "/demo", label: "Demo" },
  { href: "/customers", label: "Customers" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
]

/**
 * Fixed header. Transparent over each page's dark hero, then a dark glass
 * bar once the reader scrolls, so "Schedule a call" is always one click away.
 */
export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => setIsOpen(false), [pathname])

  const solid = scrolled || isOpen

  return (
    <header data-solid={solid ? "true" : "false"} className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl px-3 py-2.5 transition-all duration-500 sm:px-5 ${
          solid
            ? "border border-white/10 bg-navy-950/90 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl"
            : "border border-transparent"
        }`}
      >
        <Link href="/" className="group flex min-w-0 items-center gap-2.5">
          <Image src="/emblem.png" alt="Scheduling Wizard" width={171} height={356} priority className="h-10 w-auto shrink-0 transition-transform duration-300 group-hover:scale-105" />
          <span className="truncate text-[15px] font-semibold tracking-[0.08em] text-white sm:text-base">SCHEDULING <span className="text-yellow-500">WIZARD</span></span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => {
            const active = pathname === l.href || pathname.startsWith(l.href + "/")
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`nav-item relative rounded-full px-3.5 py-2 text-[15px] font-medium transition-all duration-200 active:scale-95 ${
                  active ? "text-white" : "text-white/80 hover:bg-white/[0.06] hover:text-white"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {l.label}
                <span aria-hidden className={`absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-yellow-500 transition-all duration-300 ${active ? "opacity-100" : "scale-x-0 opacity-0"}`} />
              </Link>
            )
          })}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/book"
            className="btn-gold group hidden items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-navy-950 sm:inline-flex"
          >
            Schedule a call
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((o) => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white transition hover:bg-white/10 lg:hidden"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-white/10 bg-navy-950/90 p-3 shadow-2xl backdrop-blur-xl lg:hidden">
          {[{ href: "/", label: "Home" }, ...LINKS].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setIsOpen(false)}
              className={`block rounded-xl px-4 py-3 text-[15px] font-medium transition active:scale-[0.98] active:bg-white/10 ${pathname === l.href ? "bg-white/[0.06] text-yellow-400" : "text-white/80 hover:bg-white/5 hover:text-white"}`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/book"
            onClick={() => setIsOpen(false)}
            className="btn-gold mt-2 flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-[15px] font-semibold text-navy-950"
          >
            Schedule a call
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </header>
  )
}
