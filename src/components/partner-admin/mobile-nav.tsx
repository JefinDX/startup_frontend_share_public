"use client"

import { useEffect, useRef, useState } from "react"
import { Sidebar } from "@/components/partner-admin/sidebar"

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false)
    }
    if (open) document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [open])

  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement as HTMLElement | null
    panelRef.current?.focus()
    return () => previouslyFocused?.focus()
  }, [open])

  return (
    <>
      <button
        type="button"
        className="inline-flex items-center justify-center rounded-md border px-3 py-2 text-sm md:hidden"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-sidebar"
      >
        <span className="sr-only">Open menu</span>
        {/* simple hamburger icon */}
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" className="fill-current">
          <path d="M3 6h18v2H3zM3 11h18v2H3zM3 16h18v2H3z" />
        </svg>
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-sidebar-title"
        >
          {/* backdrop */}
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} aria-hidden="true" />
          {/* panel */}
          <div id="mobile-sidebar" ref={panelRef} tabIndex={-1} className="absolute inset-y-0 left-0 w-64 outline-none">
            <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground shadow-lg">
              <div className="flex items-center justify-between border-b px-4 py-3">
                <h2 id="mobile-sidebar-title" className="text-sm font-semibold">
                  Menu
                </h2>
                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-md border px-2 py-1 text-sm"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <span className="sr-only">Close menu</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" className="fill-current">
                    <path d="M18.3 5.71 12 12l6.3 6.29-1.41 1.42L10.59 13.4 4.3 19.71 2.89 18.3 9.17 12 2.89 5.71 4.3 4.29l6.29 6.3 6.29-6.3z" />
                  </svg>
                </button>
              </div>
              {/* reuse existing Sidebar nav */}
              <div className="min-h-0 flex-1 overflow-y-auto">
                <Sidebar />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
