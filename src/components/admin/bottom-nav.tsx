"use client"
import { Link, useLocation } from "react-router-dom";
// import { usePathname } from "next/navigation"
import { Home, Store, Users, Receipt, BarChart3, Gift } from "lucide-react"

const tabs = [
  { href: "/admin", label: "Home", icon: Home },
  { href: "/admin/merchants", label: "Merchants", icon: Store },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/receipts", label: "Receipts", icon: Receipt },
  { href: "/admin/analytics", label: "Insights", icon: BarChart3 },
  // Settings is reachable from the header or deep link; keep 5 tabs for clarity
  { href: "/admin/offers", label: "Offers", icon: Gift },
]

export function BottomNav() {
  // const pathname = usePathname()
  const location = useLocation();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto grid max-w-screen-md grid-cols-5">
        {tabs.map(({ href, label, icon: Icon }) => {
          const active = location.pathname?.startsWith(href)
          return (
            <Link key={href} to={href} className="flex flex-col items-center justify-center gap-1 py-2 text-xs">
              <Icon className={`h-5 w-5 ${active ? "text-primary" : "text-muted-foreground"}`} aria-hidden="true" />
              <span className={`${active ? "text-primary" : "text-muted-foreground"}`}>{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
