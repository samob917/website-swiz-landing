"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"

import { gtmEvent } from "@/lib/gtm-client"

const CALENDLY_URL = "https://calendly.com/zacdermody-schedulingwiz/new-meeting"
const BOOK_PATH = "/book"
const SLOT_ID = "calendar-slot"
// Before Calendly reports its real height, hold the height it will have
// (measured: 880px on desktop, 832px on phones; matches #calendar-slot's CSS)
// so the card neither collapses nor jumps when the calendar arrives.
const fallbackHeight = () => (typeof window !== "undefined" && window.innerWidth < 640 ? 832 : 880)
const MIN_REAL_HEIGHT = 420

/** Ask the host to start loading the calendar now (e.g. on hover of a "Schedule a call" link). */
export function armCalendly() {
  window.dispatchEvent(new Event("sw:calendly-arm"))
}

/**
 * One Calendly calendar for the whole visit, so /book shows it instantly.
 *
 * The iframe lives in the root layout and is never moved in the DOM (moving
 * an iframe reloads it). It starts loading as soon as any page has painted. On /book it is laid exactly over the
 * page's #calendar-slot (over a look-alike placeholder); everywhere else it
 * waits invisibly, fully loaded.
 *
 * It also carries the Google Ads conversion: GTM cannot see inside the
 * iframe, so a completed booking pushes `calendly_booked` to the dataLayer.
 * Nothing the visitor typed is passed on, only that a booking happened.
 * Events: https://help.calendly.com/hc/en-us/articles/223147027
 */
export function CalendlyHost() {
  const pathname = usePathname()
  const onBook = pathname === BOOK_PATH
  const [armed, setArmed] = useState(false)
  const [ready, setReady] = useState(false)
  const [height, setHeight] = useState<number | null>(null)
  const [src, setSrc] = useState<string | null>(null)
  const [box, setBox] = useState<{ top: number; left: number; width: number } | null>(null)
  const hostRef = useRef<HTMLDivElement>(null)

  // Arm right away, on every page: Calendly needs a few seconds to draw its
  // calendar (3s+ on a phone), so it starts the moment the site is up and is
  // usually done before anyone reaches /book. The first paint goes first.
  useEffect(() => {
    if (armed) return
    if (onBook) {
      setArmed(true)
      return
    }
    const arm = () => setArmed(true)
    window.addEventListener("sw:calendly-arm", arm)
    const raf = requestAnimationFrame(() => setTimeout(arm, 0))
    return () => {
      window.removeEventListener("sw:calendly-arm", arm)
      cancelAnimationFrame(raf)
    }
  }, [armed, onBook])

  useEffect(() => {
    if (armed && !src) {
      const q = new URLSearchParams({ embed_domain: window.location.host, embed_type: "Inline", hide_gdpr_banner: "1" })
      setSrc(`${CALENDLY_URL}?${q.toString()}`)
    }
  }, [armed, src])

  // Messages from Calendly: content height, readiness, and bookings.
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com") return
      const data = e.data as { event?: unknown; payload?: { height?: string } } | null
      if (!data || typeof data.event !== "string") return
      if (data.event === "calendly.event_scheduled") gtmEvent("calendly_booked")
      if (data.event === "calendly.page_height" && data.payload?.height) {
        const h = parseInt(data.payload.height, 10)
        if (h >= MIN_REAL_HEIGHT) {
          setHeight(h)
          setReady(true)
        }
      }
      if (data.event === "calendly.event_type_viewed") setReady(true)
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  const shownHeight = height ?? fallbackHeight()

  // On /book: size the page's slot and lay the iframe over it.
  useLayoutEffect(() => {
    if (!onBook) {
      setBox(null)
      return
    }
    const slot = document.getElementById(SLOT_ID)
    if (!slot) return
    slot.style.height = `${shownHeight}px`
    const place = () => {
      const r = slot.getBoundingClientRect()
      setBox({ top: r.top + window.scrollY, left: r.left + window.scrollX, width: r.width })
    }
    place()
    const ro = new ResizeObserver(place)
    ro.observe(document.body)
    ro.observe(slot)
    window.addEventListener("resize", place)
    return () => {
      ro.disconnect()
      window.removeEventListener("resize", place)
    }
  }, [onBook, shownHeight, pathname])

  // Tell the page's slot whether the calendar is showing, so it can hide its loader.
  useEffect(() => {
    const slot = document.getElementById(SLOT_ID)
    if (slot) slot.dataset.ready = onBook && ready && box ? "true" : "false"
  }, [onBook, ready, box])

  // While waiting, keep it out of the tab order and away from screen readers.
  useEffect(() => {
    hostRef.current?.toggleAttribute("inert", !(onBook && box))
  })

  if (!src) return null

  const visible = onBook && box
  return (
    <div
      ref={hostRef}
      aria-hidden={visible ? undefined : true}
      style={
        visible
          ? {
              position: "absolute",
              top: box.top,
              left: box.left,
              width: box.width,
              height: shownHeight,
              zIndex: 5,
              opacity: ready ? 1 : 0,
              transition: "opacity 0.25s ease, height 0.3s ease",
            }
          : {
              // Waiting: on screen but invisible, behind the page and
              // unclickable. Chrome pauses hidden or off-screen frames from
              // other sites, so it must stay "visible" to finish loading.
              position: "fixed",
              top: 0,
              left: 0,
              // Same width as /book's slot, so Calendly lays out once.
              width: Math.min(958, typeof window !== "undefined" ? window.innerWidth - 18 : 958),
              height: shownHeight,
              opacity: 0,
              zIndex: -1,
              pointerEvents: "none",
            }
      }
    >
      <iframe
        src={src}
        title="Schedule a call with Scheduling Wizard"
        width="100%"
        height="100%"
        frameBorder={0}
        tabIndex={visible ? 0 : -1}
        style={{ display: "block", width: "100%", height: "100%", border: 0, borderRadius: 16 }}
      />
    </div>
  )
}
