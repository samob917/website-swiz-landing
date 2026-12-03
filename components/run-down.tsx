"use client"

import { useRunDownTo } from "@/lib/use-run-down"

/** Drop-in for server pages: glides down to the element with this id on load. */
export function RunDown({ to, offset = 0 }: { to: string; offset?: number }) {
  useRunDownTo(to, { offset })
  return null
}
