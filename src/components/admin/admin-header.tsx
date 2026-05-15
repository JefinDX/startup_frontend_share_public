"use client"

import { useEffect, useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { RoleBadge, ROLES, type Role } from "@/components/admin/role-badge"
import { Link } from "react-router-dom";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function AdminHeader() {
    const [role, setRole] = useState<Role>("Admin")
    useEffect(() => {
        const saved = typeof window !== "undefined" ? (localStorage.getItem("admin-role") as Role | null) : null
        if (saved && ROLES.includes(saved)) setRole(saved)
    }, [])
    useEffect(() => {
        if (typeof window !== "undefined") localStorage.setItem("admin-role", role)
    }, [role])

    return (
        <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
            <div className="flex items-center gap-3 px-4 py-3 md:px-6">
                <div className="flex-1">
                    <Input placeholder="Search merchants, users, receipts..." />
                </div>
                <div className="flex items-center gap-2">
                    <div className="hidden items-center gap-2 md:flex">
                        <RoleBadge role={role} onChange={setRole} />
                        <Button variant="outline">Announcements</Button>
                    </div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline">Roles</Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-44">
                            <DropdownMenuItem asChild>
                                <Link to="/admin/support">Support</Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                                <Link to="/admin/finance">Finance</Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                                <Link to="/admin/analyst">Analyst</Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                                <Link to="/admin/tech">Tech Admin</Link>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </header>
    )
}
