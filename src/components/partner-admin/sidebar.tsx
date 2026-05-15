"use client"

import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils"

const NAV = [
  { href: "/partner/admin/", label: "Dashboard" },
  { href: "/partner/admin/customers", label: "Customers" },
  { href: "/partner/admin/transactions", label: "Transactions" },
  { href: "/partner/admin/rewards", label: "Rewards & Points" },
  { href: "/partner/admin/campaigns", label: "Campaigns" },
  { href: "/partner/admin/tiers", label: "Tiers & Gamification" },
  { href: "/partner/admin/branches", label: "Branches" },
  { href: "/partner/admin/staff", label: "Staff & Roles" },
  { href: "/partner/admin/analytics", label: "Analytics" },
  { href: "/partner/admin/communications", label: "Communications" },
  { href: "/partner/admin/insights", label: "AI / Insights" },
  { href: "/partner/admin/addons", label: "Add-ons" },
  { href: "/partner/admin/billing", label: "Billing" },
  { href: "/partner/admin/settings", label: "Settings" },
]

export function Sidebar() {
  const location = useLocation()
  return (
    <div className="h-dvh bg-sidebar text-sidebar-foreground">
      <div className="p-4 text-sm font-semibold">Partner Admin</div>
      <nav className="px-2">
        <ul className="flex flex-col gap-1">
          {NAV.map((item) => {
            const active = location.pathname === item.href
            return (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className={cn(
                    "block rounded-md px-3 py-2 text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    active && "bg-sidebar-primary text-sidebar-primary-foreground",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}

export default Sidebar
