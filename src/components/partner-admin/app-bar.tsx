"use client"

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"
import { cn } from "@/lib/utils"
import Sidebar from "./sidebar"

type AppBarProps = {
  title?: string
  className?: string
}

export default function AppBar({ title = "Admin", className }: AppBarProps) {
  return (
    <header
      role="banner"
      className={cn(
        "md:hidden sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        className,
      )}
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="flex items-center justify-between px-4 h-14">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Open navigation">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-80">
            <SheetHeader className="px-4 py-3 border-b">
              <SheetTitle className="text-base">{"Navigation"}</SheetTitle>
            </SheetHeader>
            {/* Reuse existing Sidebar inside the sheet for mobile */}
            <div className="h-[calc(100%-3.25rem)] overflow-y-auto">
              <Sidebar />
            </div>
          </SheetContent>
        </Sheet>
        <div className="flex-1 text-center">
          <h1 className="text-base font-medium text-balance">{title}</h1>
        </div>
        {/* Right-side action placeholder for future search/profile */}
        <div className="w-9" aria-hidden="true" />
      </div>
    </header>
  )
}
