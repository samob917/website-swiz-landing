"use client"

import { useEffect, useState } from "react"
import Script from "next/script"

import { gtmEvent } from "@/lib/gtm-client"

const CALENDLY_URL = "https://calendly.com/zacdermody-schedulingwiz/new-meeting?hide_gdpr_banner=1"

/**
 * Calendly's inline embed, as given by Calendly (Share > Add to website >
 * Inline embed), plus a listener for the message Calendly's iframe posts
 * when someone completes a booking.
 *
 * GTM cannot see inside Calendly's iframe, so a booking is only visible to
 * Google Ads because this pushes `calendly_booked` to the dataLayer. In GTM,
 * the "Booked call" conversion tag fires on that custom event. Nothing the
 * visitor typed is passed on, only the fact that a booking happened.
 *
 * Events are documented at
 * https://help.calendly.com/hc/en-us/articles/223147027 (embed notifications).
 */
export function CalendlyInline() {
  // Calendly posts its content height; sizing the frame to it removes the
  // scrollbar inside the calendar so the page itself is the only scroll.
  const [height, setHeight] = useState<number | null>(null)

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com") return
      const data = e.data as { event?: unknown; payload?: { height?: string } } | null
      if (data && data.event === "calendly.event_scheduled") {
        gtmEvent("calendly_booked")
      }
      if (data && data.event === "calendly.page_height" && data.payload?.height) {
        const h = parseInt(data.payload.height, 10)
        if (h > 0) setHeight(h)
      }
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  return (
    <>
      <div
        className="calendly-inline-widget"
        data-url={CALENDLY_URL}
        style={{ minWidth: 320, height: height ?? 720, transition: "height 0.3s ease" }}
      />
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="afterInteractive"
      />
    </>
  )
}
