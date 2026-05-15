"use client"

import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export const ROLES = ["Super Admin", "Admin", "Reviewer", "Support", "Finance", "Analyst"] as const
export type Role = (typeof ROLES)[number]

export function RoleBadge({ role, onChange }: { role: Role; onChange: (r: Role) => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Badge className="cursor-pointer">{role}</Badge>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {ROLES.map((r) => (
          <DropdownMenuItem key={r} onClick={() => onChange(r)}>
            {r}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
