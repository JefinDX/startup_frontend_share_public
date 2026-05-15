"use client"
import type { ReactNode } from "react"
import { Topbar } from "./topbar"
import { BottomNav } from "./bottom-nav"

export function MobileShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Topbar />
      <main className="flex-1 overflow-auto p-4 pb-20">{children}</main>
      <BottomNav />
    </div>
  )
}
