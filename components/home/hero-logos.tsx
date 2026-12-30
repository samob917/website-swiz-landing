"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

type Logo = { src: string; alt: string; w: number; h: number }

/**
 * "Serving 35+ departments, including" and the white logos along the bottom
 * of the first screen. Once the reader starts scrolling toward the logo
 * section below, the logos fade away and the line settles to "Serving 35+
 * departments", so the same logos are not shown twice at once.
 */
export function HeroLogos({ logos }: { logos: Logo[] }) {
  const [away, setAway] = useState(false)

  useEffect(() => {
    const onScroll = () => setAway(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div className={`hero-logos ${away ? "is-away" : ""}`}>
      <p className="hero-logos-line text-center text-[13px] font-medium uppercase tracking-[0.16em] text-white/60">
        Serving 35+ <span className="whitespace-nowrap">departments<span className="hero-logos-incl">, including</span></span>
      </p>
      <div aria-hidden={away} className="hero-logos-row mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
        {logos.map((l) => (
          <Image
            key={l.src}
            src={l.src}
            alt={l.alt}
            width={l.w}
            height={l.h}
            style={{ height: l.h, width: "auto" }}
            className="max-h-8 opacity-85 brightness-0 invert transition-opacity duration-300 hover:opacity-100 sm:max-h-none"
          />
        ))}
      </div>
    </div>
  )
}
