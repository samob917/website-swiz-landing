"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

/**
 * The hero's owl. Floats, blinks, follows the cursor with its eyes and now
 * and then flaps up a little. Hovering asks a question; clicking answers it.
 */
export function Owl() {
  const [open, setOpen] = useState(false)
  const [hover, setHover] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const pupils = useRef<SVGGElement>(null)

  // Eyes follow the cursor.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let raf = 0
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = wrap.current
        const g = pupils.current
        if (!el || !g) return
        const r = el.getBoundingClientRect()
        const dx = e.clientX - (r.left + r.width / 2)
        const dy = e.clientY - (r.top + r.height * 0.4)
        const d = Math.hypot(dx, dy) || 1
        const k = Math.min(1, d / 300) * 3.2
        g.setAttribute("transform", `translate(${((dx / d) * k).toFixed(2)} ${((dy / d) * k).toFixed(2)})`)
      })
    }
    window.addEventListener("mousemove", onMove, { passive: true })
    return () => {
      window.removeEventListener("mousemove", onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Close on Escape or a click elsewhere.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    const onDown = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener("mousedown", onDown)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("mousedown", onDown)
    }
  }, [open])

  const bubble = open || hover

  return (
    <div ref={wrap} className="owl-wrap relative">
      {/* Speech bubble, to the owl's left */}
      <div
        role="status"
        className={`absolute right-[calc(100%+6px)] top-2 w-max max-w-[260px] origin-right rounded-2xl rounded-tr-md bg-white px-4 py-3 text-left text-[14px] leading-snug text-navy-950 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.55)] transition-all duration-300 ${
          bubble ? "scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0"
        }`}
      >
        {open ? (
          <>
            <p>
              Between you and me: these are the people you want building your schedules.
              <span className="mt-1.5 block text-slate-500">Trust me. I&apos;m up all night.</span>
            </p>
            <Link href="/book" className="mt-2.5 inline-flex items-center gap-1 text-[13px] font-semibold text-yellow-700 hover:text-yellow-600">
              <span className="u-draw">Schedule a call</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </>
        ) : (
          <p className="font-medium">Psst. Can I tell you something?</p>
        )}
      </div>

      <button
        type="button"
        aria-label={open ? "Close the owl's message" : "The owl has something to tell you"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        className="owl-btn block rounded-full"
      >
        <svg viewBox="0 0 120 150" className="owl h-auto w-[104px] xl:w-[118px]" aria-hidden>
          <defs>
            <linearGradient id="owl-body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3A4C80" />
              <stop offset="1" stopColor="#1C2747" />
            </linearGradient>
            <linearGradient id="owl-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#FFE599" />
              <stop offset="1" stopColor="#B8963F" />
            </linearGradient>
          </defs>

          {/* Soft shadow below, shrinks as the owl rises */}
          <ellipse className="owl-shadow" cx="60" cy="146" rx="26" ry="3" fill="rgba(0,0,0,0.35)" />

          <g className="owl-body">
            {/* Wings */}
            <g className="owl-wing owl-wing-l">
              <path d="M30 78 C14 86 12 112 26 126 C30 112 34 98 38 88 Z" fill="#1A2443" stroke="#D9B868" strokeOpacity="0.35" />
            </g>
            <g className="owl-wing owl-wing-r">
              <path d="M90 78 C106 86 108 112 94 126 C90 112 86 98 82 88 Z" fill="#1A2443" stroke="#D9B868" strokeOpacity="0.35" />
            </g>

            {/* Body and head */}
            <path
              d="M60 40 C84 40 96 56 96 80 C96 112 82 134 60 134 C38 134 24 112 24 80 C24 56 36 40 60 40 Z"
              fill="url(#owl-body)"
              stroke="#D9B868"
              strokeOpacity="0.45"
            />
            {/* Ear tufts */}
            <path d="M34 52 L30 36 L44 46 Z" fill="#26335C" />
            <path d="M86 52 L90 36 L76 46 Z" fill="#26335C" />

            {/* Belly with gold chevrons */}
            <path d="M60 86 C76 86 84 98 84 112 C84 126 74 132 60 132 C46 132 36 126 36 112 C36 98 44 86 60 86 Z" fill="#F3EAD3" />
            <g fill="none" stroke="#C9A24E" strokeWidth="1.6" strokeLinecap="round">
              <path d="M50 100 l4 3 4 -3" />
              <path d="M62 100 l4 3 4 -3" />
              <path d="M44 110 l4 3 4 -3" />
              <path d="M56 110 l4 3 4 -3" />
              <path d="M68 110 l4 3 4 -3" />
              <path d="M50 120 l4 3 4 -3" />
              <path d="M62 120 l4 3 4 -3" />
            </g>

            {/* Face disc */}
            <path d="M60 50 C78 50 88 60 88 70 C88 82 76 88 60 84 C44 88 32 82 32 70 C32 60 42 50 60 50 Z" fill="#2E3D6B" />

            {/* Eyes */}
            <circle cx="46" cy="69" r="11.5" fill="#0D1426" stroke="url(#owl-gold)" strokeWidth="2" />
            <circle cx="74" cy="69" r="11.5" fill="#0D1426" stroke="url(#owl-gold)" strokeWidth="2" />
            <g ref={pupils}>
              <circle cx="46" cy="69" r="6.5" fill="url(#owl-gold)" />
              <circle cx="74" cy="69" r="6.5" fill="url(#owl-gold)" />
              <circle cx="46" cy="69" r="3.2" fill="#0A1020" />
              <circle cx="74" cy="69" r="3.2" fill="#0A1020" />
              <circle cx="47.6" cy="67.2" r="1.3" fill="#fff" />
              <circle cx="75.6" cy="67.2" r="1.3" fill="#fff" />
            </g>
            {/* Eyelids (blink) */}
            <g className="owl-lids" fill="#2E3D6B">
              <ellipse cx="46" cy="69" rx="12.5" ry="12.5" />
              <ellipse cx="74" cy="69" rx="12.5" ry="12.5" />
            </g>

            {/* Beak */}
            <path d="M56 78 L64 78 L60 87 Z" fill="url(#owl-gold)" />

            {/* Feet */}
            <g fill="#D9B868">
              <path d="M48 132 l-3 6 h4 l1 -3 1 3 h4 l-3 -6 Z" />
              <path d="M68 132 l-3 6 h4 l1 -3 1 3 h4 l-3 -6 Z" />
            </g>

            {/* Wizard hat */}
            <g className="owl-hat" transform="rotate(-12 60 44)">
              <path d="M40 46 C52 41 68 41 80 46 L80 48 C68 44 52 44 40 48 Z" fill="#0F1628" />
              <path d="M44 46 L60 6 L76 46 Z" fill="#141D36" stroke="#D9B868" strokeOpacity="0.5" />
              <path d="M47 39 C55 36 65 36 73 39 L74 43 C65 40 55 40 46 43 Z" fill="url(#owl-gold)" />
              <path d="M61 22 l1.4 3 3.2 .4 -2.4 2.2 .7 3.2 -2.9 -1.6 -2.9 1.6 .7 -3.2 -2.4 -2.2 3.2 -.4 Z" fill="#FFE599" />
            </g>
          </g>
        </svg>
      </button>
    </div>
  )
}
