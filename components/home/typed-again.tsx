"use client"

import { useEffect, useState } from "react"

import { introPlayed } from "@/lib/intro"

const WORD = "Again."

/**
 * "Again." typed out letter by letter with a blinking gold cursor, the way
 * the original homepage did it. The full word sits invisibly underneath so
 * the headline never shifts while it types.
 */
export function TypedAgain() {
  const [n, setN] = useState(() => (introPlayed() ? WORD.length : 0))

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(WORD.length)
      return
    }
    if (n >= WORD.length) return
    const t = setTimeout(() => setN((v) => v + 1), n === 0 ? 650 : 130)
    return () => clearTimeout(t)
  }, [n])

  return (
    <span className="relative inline-grid whitespace-nowrap">
      <span aria-hidden className="invisible [grid-area:1/1]">{WORD}</span>
      <span className="[grid-area:1/1]">
        <span className="text-gradient-gold">{WORD.slice(0, n)}</span>
        <span aria-hidden className="hero-cursor -ml-[0.04em] font-light">|</span>
      </span>
      <span className="sr-only">{WORD}</span>
    </span>
  )
}
