"use client"

import type * as React from "react"
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils"
import { Home, Users, Receipt, Gift, Megaphone } from "lucide-react"

type Item = {
  href: string
  label: string
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  exact?: boolean
}

const items: Item[] = [
  { href: "/admin", label: "Home", icon: Home, exact: true },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/transactions", label: "Transactions", icon: Receipt },
  { href: "/admin/rewards", label: "Rewards", icon: Gift },
  { href: "/admin/campaigns", label: "Campaigns", icon: Megaphone },
]

export default function BottomNav() {
  const location = useLocation()

  const isActive = (item: Item) => {
    if (item.exact) return location.pathname === item.href
    return location.pathname.startsWith(item.href)
  }

  return (
    <nav
      aria-label="Primary"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t bg-background"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="grid grid-cols-5">
        {items.map((item) => {
          const active = isActive(item)
          const Icon = item.icon
          return (
            <li key={item.href} className="flex">
              <Link
                to={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex flex-1 flex-col items-center justify-center gap-1 py-2 text-xs",
                  active ? "text-primary" : "text-muted-foreground",
                )}
              >
                <Icon className={cn("h-5 w-5", active ? "stroke-primary" : "stroke-current")} />
                <span className="leading-none">{item.label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
