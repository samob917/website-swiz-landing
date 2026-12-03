"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"

/**
 * A thin gold bar across the top of the window the moment an internal link
 * is clicked, so every click is acknowledged at once, and it completes when
 * the new page is in place.
 */
export function RouteProgress() {
  const pathname = usePathname()
  const [state, setState] = useState<"idle" | "loading" | "done">("idle")
  const timer = useRef<number | undefined>(undefined)
  const pending = useRef<HTMLAnchorElement | null>(null)

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.("a") as HTMLAnchorElement | null
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin) return
      if (url.pathname === location.pathname) return
      window.clearTimeout(timer.current)
      pending.current?.classList.remove("link-pending")
      a.classList.add("link-pending")
      pending.current = a
      setState("loading")
    }
    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [])

  useEffect(() => {
    pending.current?.classList.remove("link-pending")
    pending.current = null
    setState((s) => (s === "loading" ? "done" : s))
    timer.current = window.setTimeout(() => setState("idle"), 450)
    return () => window.clearTimeout(timer.current)
  }, [pathname])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[3px]">
      <div
        className={`h-full bg-gradient-to-r from-yellow-500 via-yellow-300 to-yellow-500 shadow-[0_0_12px_rgba(217,184,104,0.9)] ${
          state === "loading"
            ? "w-[75%] opacity-100 transition-[width] duration-[2500ms] ease-out"
            : state === "done"
              ? "w-full opacity-0 transition-[width,opacity] duration-300 ease-out"
              : "w-0 opacity-0"
        }`}
      />
    </div>
  )
}
