"use client"

import { useEffect, useRef } from "react"

/** A soft light in the hero that follows the cursor. Off for touch and reduced motion. */
export function HeroSpotlight() {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = ref.current
    const host = el?.parentElement
    if (!el || !host) return
    if (window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return
    let raf = 0
    const onMove = (e: MouseEvent) => {
      const r = host.getBoundingClientRect()
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", `${e.clientX - r.left}px`)
        el.style.setProperty("--my", `${e.clientY - r.top}px`)
        el.style.opacity = "1"
      })
    }
    const onLeave = () => { el.style.opacity = "0" }
    host.addEventListener("mousemove", onMove)
    host.addEventListener("mouseleave", onLeave)
    return () => {
      host.removeEventListener("mousemove", onMove)
      host.removeEventListener("mouseleave", onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <div ref={ref} aria-hidden className="hero-spot" />
}
