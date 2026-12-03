"use client"

import { useEffect } from "react"

import { markIntroPlayed } from "@/lib/intro"

/** Marks the home intro as seen once the reader leaves the home page. */
export function IntroMarker() {
  useEffect(() => () => markIntroPlayed(), [])
  return null
}
