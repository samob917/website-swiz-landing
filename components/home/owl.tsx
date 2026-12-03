"use client"

import { useEffect, useRef, useState } from "react"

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

  // Once the message is out, the hero's "Schedule a call" button starts
  // bouncing and the owl looks at it.
  const cue = open && typed >= TELL.length + SIGN.length
  const cueRef = useRef(false)
  useEffect(() => {
    cueRef.current = cue
    const btn = document.getElementById("hero-cta")
    if (!btn) return
    btn.classList.toggle("owl-cue", cue)
    if (cue) {
      const g = pupils.current
      const el = wrap.current
      if (g && el) {
        const a = el.getBoundingClientRect()
        const b = btn.getBoundingClientRect()
        const dx = b.left + b.width / 2 - (a.left + a.width / 2)
        const dy = b.top + b.height / 2 - (a.top + a.height * 0.4)
        const d = Math.hypot(dx, dy) || 1
        g.setAttribute("transform", `translate(${((dx / d) * 3.4).toFixed(2)} ${((dy / d) * 3.4).toFixed(2)})`)
      }
    }
    // Slow, quiet gold sparkles twinkle up from under and around the button.
    let timer = 0
    if (cue && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const sparkle = () => {
        const b = btn.getBoundingClientRect()
        // Mostly under the button, some at the ends, a few above.
        const r = Math.random()
        let x: number, y: number
        if (r < 0.55) {
          x = b.left + 10 + Math.random() * (b.width - 20)
          y = b.bottom + 4 + Math.random() * 16
        } else if (r < 0.85) {
          const left = Math.random() < 0.5
          x = left ? b.left - 6 - Math.random() * 16 : b.right + 6 + Math.random() * 16
          y = b.top + Math.random() * b.height
        } else {
          x = b.left + 14 + Math.random() * (b.width - 28)
          y = b.top - 6 - Math.random() * 10
        }
        const sp = document.createElement("span")
        sp.className = "owl-spark"
        const size = 9 + Math.random() * 8
        sp.style.width = sp.style.height = `${size.toFixed(1)}px`
        document.body.appendChild(sp)
        const rise = 14 + Math.random() * 22
        const drift = (Math.random() - 0.5) * 14
        const spin = (Math.random() < 0.5 ? -1 : 1) * (40 + Math.random() * 60)
        const anim = sp.animate(
          [
            { transform: `translate(${x}px, ${y}px) scale(0) rotate(0deg)`, opacity: 0 },
            { transform: `translate(${x + drift * 0.4}px, ${y - rise * 0.35}px) scale(1) rotate(${spin * 0.4}deg)`, opacity: 1, offset: 0.35 },
            { transform: `translate(${x + drift * 0.7}px, ${y - rise * 0.7}px) scale(0.7) rotate(${spin * 0.7}deg)`, opacity: 0.8, offset: 0.7 },
            { transform: `translate(${x + drift}px, ${y - rise}px) scale(0) rotate(${spin}deg)`, opacity: 0 },
          ],
          { duration: 2200 + Math.random() * 1400, easing: "ease-in-out", fill: "both" },
        )
        anim.onfinish = () => sp.remove()
        anim.oncancel = () => sp.remove()
      }
      for (let k = 0; k < 4; k++) window.setTimeout(sparkle, k * 140)
      timer = window.setInterval(sparkle, 190)
    }

    return () => {
      btn.classList.remove("owl-cue")
      window.clearInterval(timer)
    }
  }, [cue])

  // Eyes follow the cursor.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let raf = 0
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        if (cueRef.current) return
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
        className={`owl-bubble absolute right-[calc(100%+10px)] top-10 w-[250px] origin-right rounded-2xl rounded-tr-sm border border-yellow-500/30 bg-navy-950/95 px-4 py-3.5 text-left shadow-[0_24px_50px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md transition-all duration-300 ${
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
        <svg viewBox="0 0 120 150" className="owl h-auto w-[76px]" aria-hidden>
          <defs>
            <linearGradient id="owl-body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#E6DBC2" />
              <stop offset="1" stopColor="#BFAA7C" />
            </linearGradient>
            <linearGradient id="owl-wing" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#C9B486" />
              <stop offset="1" stopColor="#9E8655" />
            </linearGradient>
            <linearGradient id="owl-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#FFE9A8" />
              <stop offset="1" stopColor="#C9A24E" />
            </linearGradient>
          </defs>

          {/* Shadow on the "perch", shrinks while hovering */}
          <ellipse className="owl-shadow" cx="60" cy="146" rx="22" ry="2.6" fill="rgba(0,0,0,0.45)" />

          <g className="owl-body">
            {/* Wings, behind the body */}
            <g className="owl-wing owl-wing-l">
              <path d="M33 82 C17 88 14 110 24 126 C32 120 38 106 39 92 Z" fill="url(#owl-wing)" />
              <path d="M25 114 q4 -2 8 -9 M24 121 q5 -2 9 -10" stroke="#A88A45" strokeOpacity="0.55" strokeWidth="1.3" fill="none" strokeLinecap="round" />
            </g>
            <g className="owl-wing owl-wing-r">
              <path d="M87 82 C103 88 106 110 96 126 C88 120 82 106 81 92 Z" fill="url(#owl-wing)" />
              <path d="M95 114 q-4 -2 -8 -9 M96 121 q-5 -2 -9 -10" stroke="#A88A45" strokeOpacity="0.55" strokeWidth="1.3" fill="none" strokeLinecap="round" />
            </g>

            {/* Body: one soft egg shape */}
            <path d="M60 46 C82 46 93 62 93 86 C93 115 79 136 60 136 C41 136 27 115 27 86 C27 62 38 46 60 46 Z" fill="url(#owl-body)" />
            {/* Ear tufts */}
            <path d="M37 60 L33 45 L47 54 Z" fill="#C8B488" />
            <path d="M83 60 L87 45 L73 54 Z" fill="#C8B488" />

            {/* Snowy-owl speckles */}
            <g fill="#B8963F" opacity="0.55">
              <path d="M48 104 q3 2.4 6 0" stroke="#B8963F" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              <path d="M66 104 q3 2.4 6 0" stroke="#B8963F" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              <path d="M57 114 q3 2.4 6 0" stroke="#B8963F" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              <path d="M42 117 q3 2.4 6 0" stroke="#B8963F" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              <path d="M72 117 q3 2.4 6 0" stroke="#B8963F" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              <path d="M50 125 q3 2.4 6 0" stroke="#B8963F" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              <path d="M64 125 q3 2.4 6 0" stroke="#B8963F" strokeWidth="1.6" fill="none" strokeLinecap="round" />
            </g>

            {/* Face disc */}
            <path d="M60 58 C75 56 87 63 87 75 C87 86 76 90 60 86.5 C44 90 33 86 33 75 C33 63 45 56 60 58 Z" fill="#EFE6D2" />

            {/* Eyes */}
            <circle cx="47.5" cy="74" r="10.5" fill="#0F1628" />
            <circle cx="72.5" cy="74" r="10.5" fill="#0F1628" />
            <g ref={pupils}>
              <circle cx="47.5" cy="74" r="6.4" fill="url(#owl-gold)" />
              <circle cx="72.5" cy="74" r="6.4" fill="url(#owl-gold)" />
              <circle cx="47.5" cy="74" r="3.1" fill="#0A1020" />
              <circle cx="72.5" cy="74" r="3.1" fill="#0A1020" />
              <circle cx="49.2" cy="72.2" r="1.4" fill="#fff" />
              <circle cx="74.2" cy="72.2" r="1.4" fill="#fff" />
            </g>
            {/* Eyelids */}
            <g className="owl-lids" fill="#E3D7BC">
              <circle cx="47.5" cy="74" r="11.5" />
              <circle cx="72.5" cy="74" r="11.5" />
            </g>

            {/* Beak */}
            <path d="M56.8 82 L63.2 82 L60 89.5 Z" fill="#C9A24E" />

            {/* Feet */}
            <g className="owl-feet" fill="#C9A24E">
              <path d="M50 134 l-3 6 h3.6 l1 -2.6 1 2.6 h3.6 l-3 -6 Z" />
              <path d="M66 134 l-3 6 h3.6 l1 -2.6 1 2.6 h3.6 l-3 -6 Z" />
            </g>

            {/* Wizard hat, navy so it reads against the cream */}
            <g transform="rotate(-14 60 50)">
              <ellipse cx="60" cy="51" rx="19" ry="3.4" fill="#1B2647" stroke="#E6C877" strokeWidth="1.2" />
              <path d="M46.5 51 L61 17 L73.5 51 Z" fill="#1B2647" stroke="#E6C877" strokeWidth="1.2" strokeLinejoin="round" />
              <path d="M48 46 C55 44 65 44 72 46 L73 49.6 C65 47.6 55 47.6 47 49.6 Z" fill="url(#owl-gold)" />
              <path className="owl-star" d="M61 12 l1.5 3.2 3.4 .4 -2.5 2.3 .7 3.4 -3.1 -1.7 -3.1 1.7 .7 -3.4 -2.5 -2.3 3.4 -.4 Z" fill="#FFE599" />
            </g>
          </g>
        </svg>
      </button>
    </div>
  )
}
