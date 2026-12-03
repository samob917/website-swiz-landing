"use client"

import { useEffect, useRef } from "react"

type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number }

/**
 * Gold sparkles that trail from the wand cursor's tip, and a small burst on
 * click. Desktop pointers only; nothing on touch screens or with reduced motion.
 */
export function WandSparkles() {
  const ref = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      canvas.width = innerWidth * dpr
      canvas.height = innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener("resize", resize)

    const parts: P[] = []
    let raf = 0
    let last = { x: -1, y: -1 }

    const spawn = (x: number, y: number, n: number, speed: number) => {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2
        const v = speed * (0.4 + Math.random())
        parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v + 0.15, life: 0, max: 450 + Math.random() * 450, size: 1 + Math.random() * 2.2 })
      }
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const star = (x: number, y: number, r: number) => {
      ctx.beginPath()
      ctx.moveTo(x, y - r * 2)
      ctx.quadraticCurveTo(x, y, x + r * 2, y)
      ctx.quadraticCurveTo(x, y, x, y + r * 2)
      ctx.quadraticCurveTo(x, y, x - r * 2, y)
      ctx.quadraticCurveTo(x, y, x, y - r * 2)
      ctx.fill()
    }

    let prev = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(40, now - prev)
      prev = now
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]
        p.life += dt
        if (p.life >= p.max) { parts.splice(i, 1); continue }
        p.x += p.vx * (dt / 16)
        p.y += p.vy * (dt / 16)
        p.vy += 0.012 * (dt / 16)
        const t = 1 - p.life / p.max
        ctx.globalAlpha = t
        ctx.fillStyle = Math.random() < 0.5 ? "#FFE599" : "#D9B868"
        ctx.shadowColor = "rgba(255, 220, 140, 0.9)"
        ctx.shadowBlur = 6
        star(p.x, p.y, p.size * t)
      }
      ctx.globalAlpha = 1
      raf = parts.length ? requestAnimationFrame(tick) : 0
    }

    // The star tip sits 6px in from the cursor hotspot.
    const onMove = (e: MouseEvent) => {
      const x = e.clientX + 3, y = e.clientY + 3
      const d = Math.hypot(x - last.x, y - last.y)
      if (last.x < 0 || d > 14) {
        spawn(x, y, 1, 0.5)
        last = { x, y }
      }
    }
    const onDown = (e: MouseEvent) => spawn(e.clientX + 3, e.clientY + 3, 14, 1.8)

    window.addEventListener("mousemove", onMove, { passive: true })
    window.addEventListener("mousedown", onDown)
    return () => {
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mousedown", onDown)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[80] h-screen w-screen" />
}
