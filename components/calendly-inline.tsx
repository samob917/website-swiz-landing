"use client"

import { useEffect, useRef, useState } from "react"

import { gtmEvent } from "@/lib/gtm-client"

const CALENDLY_URL = "https://calendly.com/zacdermody-schedulingwiz/new-meeting?hide_gdpr_banner=1"
const WIDGET_JS = "https://assets.calendly.com/assets/external/widget.js"

type CalendlyApi = { initInlineWidget: (o: { url: string; parentElement: HTMLElement }) => void }
declare global {
  interface Window { Calendly?: CalendlyApi }
}

// One shared promise, so the script is fetched once per visit to the site.
let widgetPromise: Promise<CalendlyApi> | null = null
export function loadCalendly(): Promise<CalendlyApi> {
  if (window.Calendly) return Promise.resolve(window.Calendly)
  if (widgetPromise) return widgetPromise
  widgetPromise = new Promise((resolve, reject) => {
    const s = document.createElement("script")
    s.src = WIDGET_JS
    s.async = true
    s.onload = () => (window.Calendly ? resolve(window.Calendly) : reject(new Error("Calendly missing")))
    s.onerror = () => {
      widgetPromise = null
      s.remove()
      reject(new Error("Calendly failed to load"))
    }
    document.head.appendChild(s)
  })
  return widgetPromise
}

/**
 * Calendly's inline calendar, started by us on every visit.
 *
 * Calendly's own embed only scans the page once, when its script first
 * loads. The site changes pages without a full reload, so a second visit to
 * /book would find the script already loaded and the calendar box empty.
 * Calling initInlineWidget ourselves fixes that.
 *
 * GTM cannot see inside Calendly's iframe, so a booking is only visible to
 * Google Ads because this pushes `calendly_booked` to the dataLayer. Nothing
 * the visitor typed is passed on, only the fact that a booking happened.
 * Events: https://help.calendly.com/hc/en-us/articles/223147027
 */
export function CalendlyInline() {
  const box = useRef<HTMLDivElement>(null)
  // Calendly posts its content height; sizing the frame to it removes the
  // scrollbar inside the calendar so the page itself is the only scroll.
  const [height, setHeight] = useState<number | null>(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com") return
      const data = e.data as { event?: unknown; payload?: { height?: string } } | null
      if (!data) return
      if (data.event === "calendly.event_scheduled") gtmEvent("calendly_booked")
      if (data.event === "calendly.event_type_viewed" || data.event === "calendly.page_height") setReady(true)
      if (data.event === "calendly.page_height" && data.payload?.height) {
        const h = parseInt(data.payload.height, 10)
        if (h > 0) setHeight(h)
      }
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  useEffect(() => {
    let cancelled = false
    setFailed(false)
    loadCalendly()
      .then((api) => {
        const el = box.current
        if (cancelled || !el) return
        el.innerHTML = ""
        api.initInlineWidget({ url: CALENDLY_URL, parentElement: el })
      })
      .catch(() => !cancelled && setFailed(true))
    // If Calendly never answers, offer a retry instead of an empty box.
    const t = window.setTimeout(() => !cancelled && setFailed((f) => f || !box.current?.querySelector("iframe")), 12000)
    return () => {
      cancelled = true
      window.clearTimeout(t)
    }
  }, [attempt])

  return (
    <div className="relative" style={{ minWidth: 320, height: height ?? 720, transition: "height 0.3s ease" }}>
      <div ref={box} className="h-full w-full [&_iframe]:!h-full" />

      {!ready && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-white text-center">
          {failed ? (
            <>
              <p className="text-[15px] text-slate-600">The calendar is taking longer than usual.</p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setAttempt((a) => a + 1)}
                  className="btn-gold rounded-full px-5 py-2.5 text-sm font-semibold text-navy-950"
                >
                  Try again
                </button>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="u-draw text-sm font-semibold text-navy-950"
                >
                  Open the calendar in a new tab
                </a>
              </div>
            </>
          ) : (
            <>
              <span className="h-9 w-9 animate-spin rounded-full border-[3px] border-yellow-500/25 border-t-yellow-500" />
              <p className="text-sm font-medium text-slate-500">Loading calendar…</p>
            </>
          )}
        </div>
      )}
    </div>
  )
}
