"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"

import { introPlayed } from "@/lib/intro"

const WORD = "Again."

// useLayoutEffect warns during server rendering; this runs it only in the browser.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect

/**
 * "Again." typed out letter by letter with a blinking gold cursor. The full
 * word sits invisibly underneath, so "Never Schedule" never moves: the
 * letters fill that space from the left, and the cursor glides right after
 * each one instead of jumping.
 */
export function TypedAgain() {
  const [n, setN] = useState(() => (introPlayed() ? WORD.length : 0))
  const typed = useRef<HTMLSpanElement>(null)
  const [x, setX] = useState(0)
  const [glide, setGlide] = useState(false)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(WORD.length)
      return
    }
    if (n >= WORD.length) return
    const t = setTimeout(() => setN((v) => v + 1), n === 0 ? 650 : 130)
    return () => clearTimeout(t)
  }, [n])

  // The cursor sits at the right edge of the letters typed so far. It is
  // measured rather than flowed after the text, so it can slide between
  // positions. The observer re-measures when the headline resizes.
  useIsoLayoutEffect(() => {
    const el = typed.current
    if (!el) return
    const measure = () => setX(el.getBoundingClientRect().width)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [n])

  // No slide on the first placement, so a returning visit shows the cursor
  // already at the end of the word.
  useEffect(() => {
    const id = requestAnimationFrame(() => setGlide(true))
    return () => cancelAnimationFrame(id)
  }, [])

  // The letters and cursor are drawn with CSS (attr() content) rather than as
  // text, so the headline's text is exactly "Never Schedule Again." for
  // search engines and screen readers, however far the typing has got.
  return (
    <span className="relative inline-grid whitespace-nowrap text-left">
      <span aria-hidden data-w={WORD} className="invisible [grid-area:1/1] before:content-[attr(data-w)]" />
      <span aria-hidden className="[grid-area:1/1] justify-self-start">
        <span ref={typed} data-t={WORD.slice(0, n)} className="text-gradient-gold before:content-[attr(data-t)]" />
      </span>
      <span
        aria-hidden
        className={`hero-cursor pointer-events-none absolute left-0 top-0 -ml-[0.04em] font-light before:content-['|'] ${
          glide ? "transition-transform duration-[120ms] ease-out" : ""
        }`}
        style={{ transform: `translateX(${x}px)` }}
      />
      <span className="sr-only">{WORD}</span>
    </span>
  )
}
