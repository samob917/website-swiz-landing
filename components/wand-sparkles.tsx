"use client"

import { useEffect, useRef } from "react"

type Pt = { x: number; y: number; t: number }
type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number }

const TRAIL_MS = 480

/**
 * A smooth gold trace that follows the wand cursor's tip and fades out, with
 * the odd tiny sparkle, plus a small burst on click. Desktop pointers only;
 * nothing on touch screens or with reduced motion.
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

    const trail: Pt[] = []
    const sparks: Spark[] = []
    let raf = 0
    let prev = performance.now()

    const kick = () => { if (!raf) { prev = performance.now(); raf = requestAnimationFrame(tick) } }

    const spark = (x: number, y: number, n: number, speed: number) => {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2
        const v = speed * (0.4 + Math.random())
        sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: 350 + Math.random() * 350, size: 0.8 + Math.random() * 1.4 })
      }
      kick()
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

    const tick = (now: number) => {
      const dt = Math.min(40, now - prev)
      prev = now
      ctx.clearRect(0, 0, innerWidth, innerHeight)

      // Drop trail points older than the fade window.
      while (trail.length && now - trail[0].t > TRAIL_MS) trail.shift()

      // The trace: short smoothed segments, thin and faint at the tail,
      // fuller and brighter at the tip.
      if (trail.length > 2) {
        ctx.lineCap = "round"
        ctx.lineJoin = "round"
        ctx.shadowColor = "rgba(255, 214, 120, 0.8)"
        ctx.shadowBlur = 8
        for (let i = 1; i < trail.length - 1; i++) {
          const a = trail[i - 1], b = trail[i], c = trail[i + 1]
          const age = 1 - (now - b.t) / TRAIL_MS
          const pos = i / (trail.length - 1)
          const k = Math.max(0, Math.min(1, age * pos))
          ctx.strokeStyle = `rgba(222, 186, 96, ${0.95 * k})`
          ctx.lineWidth = 0.6 + 3.4 * k
          ctx.beginPath()
          ctx.moveTo((a.x + b.x) / 2, (a.y + b.y) / 2)
          ctx.quadraticCurveTo(b.x, b.y, (b.x + c.x) / 2, (b.y + c.y) / 2)
          ctx.stroke()
        }
      }

      ctx.shadowColor = "rgba(255, 220, 140, 0.9)"
      ctx.shadowBlur = 6
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i]
        p.life += dt
        if (p.life >= p.max) { sparks.splice(i, 1); continue }
        p.x += p.vx * (dt / 16)
        p.y += p.vy * (dt / 16)
        const t = 1 - p.life / p.max
        ctx.globalAlpha = t
        ctx.fillStyle = "#FFE599"
        star(p.x, p.y, p.size * t)
      }
      ctx.globalAlpha = 1
      ctx.shadowBlur = 0

      raf = trail.length || sparks.length ? requestAnimationFrame(tick) : 0
    }

    // The star tip sits a few px in from the cursor hotspot.
    let lastSpark = 0
    const onMove = (e: MouseEvent) => {
      const x = e.clientX + 1, y = e.clientY + 1
      const now = performance.now()
      trail.push({ x, y, t: now })
      if (trail.length > 64) trail.shift()
      if (now - lastSpark > 140 && Math.random() < 0.6) { spark(x, y, 1, 0.35); lastSpark = now }
      kick()
    }
    const onDown = (e: MouseEvent) => spark(e.clientX + 1, e.clientY + 1, 12, 1.6)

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
