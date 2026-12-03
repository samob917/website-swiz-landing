"use client"

import { useEffect, useRef, useState } from "react"

/** Counts a stat like "95%+" up from zero the first time it scrolls into view. */
export function CountUp({ value }: { value: string }) {
  const target = parseInt(value, 10) || 0
  const suffix = value.replace(/^\d+/, "")
  const ref = useRef<HTMLSpanElement | null>(null)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(target)
      return
    }
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / 1400)
        setShown(Math.round(target * (1 - Math.pow(1 - p, 3))))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [target])

  return (
    <span ref={ref} className="tabular-nums">
      {shown}
      {/* A "%" reads as part of the number, so it stays white; "+" and "s" are gold. */}
      {suffix.startsWith("%") && <span>%</span>}
      <span className="text-yellow-500">{suffix.replace(/^%/, "")}</span>
    </span>
  )
}
