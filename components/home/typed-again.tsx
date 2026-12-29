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

  // The letters and cursor are drawn with CSS (attr() content) rather than as
  // text, so the headline's text is exactly "Never Schedule Again." for
  // search engines and screen readers, however far the typing has got.
  return (
    <span className="relative inline-grid whitespace-nowrap">
      <span aria-hidden data-w={WORD} className="invisible [grid-area:1/1] before:content-[attr(data-w)]" />
      <span aria-hidden className="[grid-area:1/1]">
        <span data-t={WORD.slice(0, n)} className="text-gradient-gold before:content-[attr(data-t)]" />
        <span className="hero-cursor -ml-[0.04em] font-light before:content-['|']" />
      </span>
      <span className="sr-only">{WORD}</span>
    </span>
  )
}
