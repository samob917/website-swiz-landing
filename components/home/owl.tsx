"use client"

import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react"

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
    // A soft gold light glides from the owl to the button, leaving a thin
    // trail of fading dust, and lands with a small glint.
    let timer = 0
    let raf = 0
    const spawn = (cls: string, x: number, y: number, size: number, frames: Keyframe[], duration: number) => {
      const sp = document.createElement("span")
      sp.className = cls
      sp.style.width = sp.style.height = `${size.toFixed(1)}px`
      sp.style.transform = `translate(${x}px, ${y}px)`
      document.body.appendChild(sp)
      const anim = sp.animate(frames, { duration, easing: "ease-out", fill: "both" })
      anim.onfinish = () => sp.remove()
      anim.oncancel = () => sp.remove()
    }
    if (cue && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const fly = () => {
        const el = wrap.current
        if (!el) return
        const a = el.getBoundingClientRect()
        const b = btn.getBoundingClientRect()
        const x0 = a.left + a.width * 0.3
        const y0 = a.bottom - a.height * 0.12
        const x1 = b.right - 16
        const y1 = b.top + b.height * 0.5
        // Drop straight down from the owl first, clear of the bubble, then
        // sweep across to the button.
        const cx = x0
        const cy = y0 + 240
        const orb = document.createElement("span")
        orb.className = "owl-orb"
        document.body.appendChild(orb)
        const dur = 1700
        let t0 = 0
        let lastDust = 0
        const step = (now: number) => {
          if (!t0) t0 = now
          const k = Math.min(1, (now - t0) / dur)
          const t = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2
          const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1
          const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1
          const o = k < 0.12 ? k / 0.12 : 1
          orb.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`
          orb.style.opacity = String(o)
          if (now - lastDust > 34) {
            lastDust = now
            const sx = x + (Math.random() - 0.5) * 6
            const sy = y + (Math.random() - 0.5) * 6
            spawn("owl-dust", sx, sy, 2 + Math.random() * 3, [
              { transform: `translate(${sx}px, ${sy}px) scale(1)`, opacity: 0.85 },
              { transform: `translate(${sx}px, ${sy + 8 + Math.random() * 8}px) scale(0.2)`, opacity: 0 },
            ], 900 + Math.random() * 500)
          }
          if (k < 1) {
            raf = requestAnimationFrame(step)
            return
          }
          orb.remove()
          // Arrival: a glint and a few slow twinkles on the button.
          btn.classList.remove("owl-hit")
          void btn.offsetWidth
          btn.classList.add("owl-hit")
          spawn("owl-glint", x1, y1, 30, [
            { transform: `translate(${x1}px, ${y1}px) scale(0.2) rotate(0deg)`, opacity: 0 },
            { transform: `translate(${x1}px, ${y1}px) scale(1) rotate(45deg)`, opacity: 1, offset: 0.3 },
            { transform: `translate(${x1}px, ${y1}px) scale(0.4) rotate(90deg)`, opacity: 0 },
          ], 900)
          for (let n = 0; n < 5; n++) {
            const ang = Math.random() * Math.PI * 2
            const sx = x1 - 20 + Math.cos(ang) * 22
            const sy = y1 + Math.sin(ang) * 16
            spawn("owl-spark", sx, sy, 8 + Math.random() * 6, [
              { transform: `translate(${sx}px, ${sy}px) scale(0)`, opacity: 0 },
              { transform: `translate(${sx}px, ${sy - 6}px) scale(1) rotate(40deg)`, opacity: 1, offset: 0.4 },
              { transform: `translate(${sx}px, ${sy - 14}px) scale(0) rotate(80deg)`, opacity: 0 },
            ], 1300 + n * 120)
          }
        }
        raf = requestAnimationFrame(step)
      }
      fly()
      timer = window.setInterval(fly, 3600)
    }

    return () => {
      btn.classList.remove("owl-cue", "owl-hit")
      window.clearInterval(timer)
      cancelAnimationFrame(raf)
      document.querySelectorAll(".owl-orb").forEach((n) => n.remove())
    }
  }, [cue])

  // Over the owl the wand cursor sheds a little gold dust from its tip,
  // so it is clear the owl can be clicked.
  const lastDust = useRef(0)
  const onWandMove = (e: ReactMouseEvent) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const now = performance.now()
    if (now - lastDust.current < 45) return
    lastDust.current = now
    for (let n = 0; n < 2; n++) {
      const x = e.clientX + 2 + (Math.random() - 0.5) * 6
      const y = e.clientY + 2 + (Math.random() - 0.5) * 6
      const sp = document.createElement("span")
      sp.className = n === 0 ? "owl-dust" : "owl-spark"
      const size = n === 0 ? 2 + Math.random() * 3 : 7 + Math.random() * 5
      sp.style.width = sp.style.height = `${size.toFixed(1)}px`
      document.body.appendChild(sp)
      const dx = (Math.random() - 0.5) * 18
      const anim = sp.animate(
        [
          { transform: `translate(${x}px, ${y}px) scale(1)`, opacity: 0.95 },
          { transform: `translate(${x + dx}px, ${y + 14 + Math.random() * 12}px) scale(0.1) rotate(90deg)`, opacity: 0 },
        ],
        { duration: 700 + Math.random() * 500, easing: "ease-out", fill: "both" },
      )
      anim.onfinish = () => sp.remove()
    }
  }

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
        onMouseMove={onWandMove}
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
