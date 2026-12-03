"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const ASK = "Psst. Can I tell you something?"
const TELL = "Between you and me: these are the people you want building your schedules."
const SIGN = "Trust me. I'm up all night."

/**
 * The hero's owl. Flies in and lands, then idles: breathes, blinks, follows
 * the cursor with its eyes. Hovering lifts it into a flutter and asks a
 * question; clicking types out the answer.
 */
export function Owl() {
  const [phase, setPhase] = useState<"away" | "flying" | "perched">("away")
  const [open, setOpen] = useState(false)
  const [hover, setHover] = useState(false)
  const [typed, setTyped] = useState(0)
  const wrap = useRef<HTMLDivElement>(null)
  const pupils = useRef<SVGGElement>(null)

  // Fly in once the headline has finished typing.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("perched")
      return
    }
    const a = window.setTimeout(() => setPhase("flying"), 1900)
    const b = window.setTimeout(() => setPhase("perched"), 1900 + 1500)
    return () => {
      window.clearTimeout(a)
      window.clearTimeout(b)
    }
  }, [])

  // Type the message out when opened.
  useEffect(() => {
    if (!open) {
      setTyped(0)
      return
    }
    const total = TELL.length + SIGN.length
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(total)
      return
    }
    let n = 0
    const id = window.setInterval(() => {
      n += 2
      setTyped(Math.min(n, total))
      if (n >= total) window.clearInterval(id)
    }, 22)
    return () => window.clearInterval(id)
  }, [open])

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
        const k = Math.min(1, d / 300) * 3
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

  const showBubble = phase === "perched" && (open || hover)
  const tell = TELL.slice(0, Math.min(typed, TELL.length))
  const sign = SIGN.slice(0, Math.max(0, typed - TELL.length))
  const done = typed >= TELL.length + SIGN.length

  return (
    <div ref={wrap} className="relative" data-owl={phase} data-hover={hover || open ? "true" : "false"}>
      {/* Speech bubble, to the owl's left */}
      <div
        role="status"
        aria-live="polite"
        className={`owl-bubble absolute right-[calc(100%+10px)] top-12 w-[250px] origin-right rounded-2xl rounded-tr-sm border border-yellow-500/30 bg-navy-950/95 px-4 py-3.5 text-left shadow-[0_24px_50px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md transition-all duration-300 ${
          showBubble ? "translate-x-0 scale-100 opacity-100" : "pointer-events-none translate-x-2 scale-95 opacity-0"
        }`}
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-yellow-400/90">The owl</p>
        {open ? (
          <>
            <p className="mt-1.5 min-h-[3.9em] text-[14px] leading-snug text-white">
              {tell}
              {sign && <span className="mt-1.5 block italic text-white/60">{sign}</span>}
            </p>
            <Link
              href="/book"
              className={`mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-yellow-400 transition-all duration-300 hover:text-yellow-300 ${
                done ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <span className="u-draw">Schedule a call</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </>
        ) : (
          <p className="mt-1.5 text-[14px] font-medium leading-snug text-white">{ASK}</p>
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
        <svg viewBox="0 0 120 150" className="owl h-auto w-[92px]" aria-hidden>
          <defs>
            <linearGradient id="owl-body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#40548F" />
              <stop offset="1" stopColor="#1D2949" />
            </linearGradient>
            <linearGradient id="owl-wing" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2A3A68" />
              <stop offset="1" stopColor="#151E38" />
            </linearGradient>
            <linearGradient id="owl-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#FFE9A8" />
              <stop offset="1" stopColor="#C9A24E" />
            </linearGradient>
            <radialGradient id="owl-glow" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="rgba(230,200,119,0.28)" />
              <stop offset="1" stopColor="rgba(230,200,119,0)" />
            </radialGradient>
          </defs>

          {/* Faint warm glow behind, so the owl reads on navy */}
          <circle cx="60" cy="86" r="58" fill="url(#owl-glow)" />

          {/* Shadow on the "perch", shrinks while hovering */}
          <ellipse className="owl-shadow" cx="60" cy="146" rx="24" ry="2.6" fill="rgba(0,0,0,0.4)" />

          <g className="owl-body">
            {/* Wings, behind the body */}
            <g className="owl-wing owl-wing-l">
              <path d="M34 80 C16 84 10 106 20 126 C30 122 38 108 40 92 Z" fill="url(#owl-wing)" />
              <path d="M22 112 C26 110 30 106 33 100 M20 120 C25 118 30 112 34 106" stroke="#D9B868" strokeOpacity="0.35" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            </g>
            <g className="owl-wing owl-wing-r">
              <path d="M86 80 C104 84 110 106 100 126 C90 122 82 108 80 92 Z" fill="url(#owl-wing)" />
              <path d="M98 112 C94 110 90 106 87 100 M100 120 C95 118 90 112 86 106" stroke="#D9B868" strokeOpacity="0.35" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            </g>

            {/* Body */}
            <path d="M60 44 C83 44 94 60 94 84 C94 114 80 136 60 136 C40 136 26 114 26 84 C26 60 37 44 60 44 Z" fill="url(#owl-body)" />
            {/* Ear tufts */}
            <path d="M35 58 L31 42 L46 52 Z" fill="#2B3B6A" />
            <path d="M85 58 L89 42 L74 52 Z" fill="#2B3B6A" />

            {/* Belly */}
            <path d="M60 92 C74 92 82 103 82 116 C82 128 72 134 60 134 C48 134 38 128 38 116 C38 103 46 92 60 92 Z" fill="#F4ECD8" />
            <g fill="none" stroke="#C9A24E" strokeWidth="1.5" strokeLinecap="round" opacity="0.85">
              <path d="M51 106 l3 2.5 3 -2.5" />
              <path d="M63 106 l3 2.5 3 -2.5" />
              <path d="M45 116 l3 2.5 3 -2.5" />
              <path d="M57 116 l3 2.5 3 -2.5" />
              <path d="M69 116 l3 2.5 3 -2.5" />
              <path d="M57 125 l3 2.5 3 -2.5" />
            </g>

            {/* Face mask */}
            <path d="M60 56 C76 54 88 62 88 74 C88 86 76 90 60 86 C44 90 32 86 32 74 C32 62 44 54 60 56 Z" fill="#33467A" />

            {/* Eyes */}
            <circle cx="47" cy="73" r="11" fill="#0B1222" stroke="url(#owl-gold)" strokeWidth="1.8" />
            <circle cx="73" cy="73" r="11" fill="#0B1222" stroke="url(#owl-gold)" strokeWidth="1.8" />
            <g ref={pupils}>
              <circle cx="47" cy="73" r="6.2" fill="url(#owl-gold)" />
              <circle cx="73" cy="73" r="6.2" fill="url(#owl-gold)" />
              <circle cx="47" cy="73" r="3" fill="#0A1020" />
              <circle cx="73" cy="73" r="3" fill="#0A1020" />
              <circle cx="48.6" cy="71.3" r="1.3" fill="#fff" />
              <circle cx="74.6" cy="71.3" r="1.3" fill="#fff" />
            </g>
            {/* Eyelids */}
            <g className="owl-lids" fill="#33467A">
              <circle cx="47" cy="73" r="12" />
              <circle cx="73" cy="73" r="12" />
            </g>

            {/* Beak */}
            <path d="M56.5 81 L63.5 81 L60 89 Z" fill="url(#owl-gold)" />

            {/* Feet */}
            <g className="owl-feet" fill="#D9B868">
              <path d="M49 134 l-3 6 h3.6 l1 -2.6 1 2.6 h3.6 l-3 -6 Z" />
              <path d="M67 134 l-3 6 h3.6 l1 -2.6 1 2.6 h3.6 l-3 -6 Z" />
            </g>

            {/* Wizard hat */}
            <g transform="rotate(-14 60 48)">
              <ellipse cx="60" cy="49" rx="20" ry="3.4" fill="#0E1527" />
              <path d="M46 49 L61 14 L74 49 Z" fill="#162042" />
              <path d="M47.5 44 C55 42 65 42 72.5 44 L73.6 47.6 C65 45.6 55 45.6 46.4 47.6 Z" fill="url(#owl-gold)" />
              <path className="owl-star" d="M61 9.5 l1.5 3.2 3.4 .4 -2.5 2.3 .7 3.4 -3.1 -1.7 -3.1 1.7 .7 -3.4 -2.5 -2.3 3.4 -.4 Z" fill="#FFE599" />
            </g>
          </g>
        </svg>
      </button>
    </div>
  )
}
