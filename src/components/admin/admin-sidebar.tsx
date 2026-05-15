"use client"

import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils"
// import { usePathname } from "next/navigation"

type Item = { href: string; label: string; active?: boolean }

export function AdminSidebar({ title, navItems }: { title: string; navItems: Item[] }) {
  const location = useLocation();

  return (
    <div className="flex h-dvh flex-col">
      <div className="px-4 py-4">
        <div className="text-lg font-semibold text-balance">{title}</div>
        <div className="text-xs text-muted-foreground">Platform Admin Panel</div>
      </div>
      <nav className="flex-1 overflow-auto px-2 py-2">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = item.active !== undefined ? item.active : location.pathname === item.href
            return (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className={cn(
                    "block rounded-md px-3 py-2 text-sm",
                    isActive ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-muted",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
      <div className="px-4 py-3 text-xs text-muted-foreground">© {new Date().getFullYear()} Unified Rewards</div>
    </div>
  )
}
