"use client"

import { useEffect, useState } from "react"

const THEMES = [
  { id: "midnight", label: "Midnight" },
  { id: "royal", label: "Royal" },
  { id: "light", label: "Light" },
]

/**
 * Preview-only control for comparing color looks. Never rendered in
 * production builds; the chosen look is kept in localStorage.
 */
export function ThemeSwitcher() {
  const [theme, setTheme] = useState("midnight")

  useEffect(() => {
    const saved = localStorage.getItem("sw-theme") || "midnight"
    setTheme(saved)
  }, [])

  useEffect(() => {
    const html = document.documentElement
    THEMES.forEach((t) => html.classList.remove(`theme-${t.id}`))
    html.classList.add(`theme-${theme}`)
    localStorage.setItem("sw-theme", theme)
  }, [theme])

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex items-center gap-1 rounded-full border border-black/10 bg-white/95 p-1 text-[13px] font-medium shadow-xl backdrop-blur">
      <span className="px-2.5 text-gray-500">Look</span>
      {THEMES.map((t) => (
        <button
          key={t.id}
          onClick={() => setTheme(t.id)}
          className={`rounded-full px-3 py-1.5 transition ${theme === t.id ? "bg-gray-900 text-white" : "text-gray-700 hover:bg-gray-100"}`}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}
