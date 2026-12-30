"use client"

import Image from "next/image"

// Very wide wordmarks carry their own height cap so they read the same size
// as the rest of the row.
type Logo = { src: string; alt: string; width: number; height: number; size?: string }

const logosRow1: Logo[] = [
  { src: "/logos/ucsf.png", alt: "UCSF", width: 140, height: 70 },
  { src: "/logos/boston-childrens.png", alt: "Boston Children's Hospital", width: 180, height: 100 },
  { src: "/logos/uw-medicine.png", alt: "UW Medicine", width: 160, height: 110 },
  { src: "/logos/ut-southwestern.png", alt: "UT Southwestern Medical Center", width: 180, height: 70 },
  { src: "/logos/ucf-health.png", alt: "UCF Health", width: 166, height: 80, size: "max-h-8 sm:max-h-10" },
  { src: "/logos/mass-general-brigham.png", alt: "Mass General Brigham", width: 160, height: 80 },
  { src: "/logos/ucla-health.png", alt: "UCLA Health", width: 189, height: 42, size: "max-h-7 sm:max-h-10" },
]

const logosRow2: Logo[] = [
  { src: "/logos/usc-la-general.png", alt: "USC LA General Medical Center", width: 200, height: 50 },
  { src: "/logos/westchester-medical-center-logo.png", alt: "Westchester Medical Center", width: 160, height: 80 },
  { src: "/logos/harnett-health.png", alt: "Harnett Health Foundation", width: 160, height: 90 },
  { src: "/logos/texas-tech.png", alt: "Texas Tech", width: 100, height: 120 },
  { src: "/logos/yale-color.png", alt: "Yale Medicine", width: 202, height: 40, size: "max-h-7 sm:max-h-9" },
  { src: "/logos/texoma-medical.png", alt: "Texoma Medical Center", width: 160, height: 60 },
  { src: "/logos/university-of-iowa.png", alt: "University of Iowa", width: 110, height: 110 },
  { src: "/logos/washu-medicine.png", alt: "WashU Medicine", width: 217, height: 32, size: "max-h-6 sm:max-h-8" },
]

// Each row is drawn twice and slides by exactly one copy, so the loop is
// seamless. The second copy is hidden from screen readers.
//
// Logos load eagerly: the row is wider than the screen, so most logos start
// off to the side, where lazy loading never fetches them until they slide in,
// which on phones left blank gaps. They are small, and both copies share one
// download.
function Row({ logos, direction }: { logos: Logo[]; direction: "left" | "right" }) {
  return (
    <div className="logo-carousel-track">
      <div className={`logo-carousel-slide ${direction === "right" ? "animate-scroll-right" : "animate-scroll-left"}`}>
        {[0, 1].map((copy) =>
          logos.map((logo) => (
            <div
              key={`${copy}-${logo.src}`}
              aria-hidden={copy === 1 || undefined}
              className="logo-carousel-item flex shrink-0 items-center justify-center px-4 sm:px-8"
            >
              <Image
                src={logo.src}
                alt={copy === 1 ? "" : logo.alt}
                width={logo.width}
                height={logo.height}
                loading="eager"
                sizes="220px"
                draggable={false}
                className={`${logo.size ?? "max-h-10 sm:max-h-16"} w-auto select-none object-contain`}
              />
            </div>
          )),
        )}
      </div>
    </div>
  )
}

export default function LogoCarousel() {
  return (
    <div className="space-y-8 overflow-hidden">
      {/* Row 1 - scrolls right */}
      <Row logos={logosRow1} direction="right" />

      {/* Row 2 - scrolls left */}
      <Row logos={logosRow2} direction="left" />
    </div>
  )
}
