"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"

const titles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/merchants": "Merchants",
  "/admin/users": "Users",
  "/admin/receipts": "Receipts",
  "/admin/analytics": "Analytics",
  "/admin/settings": "Settings",
  "/admin/support": "Support",
  "/admin/finance": "Finance",
  "/admin/analyst": "Analyst",
  "/admin/tech": "Tech Admin",
}

export function Topbar() {
  const pathname = usePathname()
  const title = titles[Object.keys(titles).find((k) => pathname?.startsWith(k)) ?? "/admin"] ?? "Admin"

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-14 max-w-screen-md items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="icon" className="text-foreground">
            <Link href="/admin">
              <Menu className="h-5 w-5" aria-hidden="true" />
              <span className="sr-only">Open menu</span>
            </Link>
          </Button>
          <h1 className="text-balance text-base font-semibold">{title}</h1>
        </div>
        <div className="flex items-center gap-2">
          {/* Reserved for future actions like search, filter, or profile */}
        </div>
      </div>
    </header>
  )
}
