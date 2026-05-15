// import type React from "react"
import { Link, Outlet, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils"
import { AdminSidebar } from "../components/admin/admin-sidebar"
import { AdminHeader } from "../components/admin/admin-header"
import { navigationsAdmin } from "./values";

// export default function AdminLayout({ children }: { children: React.ReactNode }) {
export default function AdminPageLayout() {
    const location = useLocation()

    return (
        <div className="min-h-dvh">
            <div className="grid md:grid-cols-[280px_1fr]">
                <aside className="hidden md:block border-r bg-sidebar text-sidebar-foreground">
                    <AdminSidebar
                        title="Rewardsgram Admin"
                        navItems={navigationsAdmin.map((n) => ({
                            ...n,
                            active: location.pathname === n.href,
                        }))}
                    />
                </aside>
                <main className="flex min-h-dvh flex-col">
                    <AdminHeader />
                    {/* <div className="p-4 md:p-6">{children}</div> */}
                    <div className="p-4 md:p-6"><Outlet /></div>
                </main>
            </div>
            {/* MOBILE UI CODE BELOW */}
            {/* <nav className="fixed bottom-0 left-0 right-0 z-10 grid grid-cols-5 gap-1 border-t bg-background/80 backdrop-blur md:hidden">
                {[
                    { href: "/admin", label: "Home" },
                    { href: "/admin/receipts", label: "Receipts" },
                    { href: "/admin/analytics", label: "Analytics" },
                    { href: "/admin/support", label: "Support" },
                    { href: "/admin/settings", label: "Settings" },
                ].map((item) => (
                    <Link
                        key={item.href}
                        to={item.href}
                        className={cn(
                            "px-3 py-2 text-center text-sm",
                            location.pathname === item.href ? "text-primary font-medium" : "text-muted-foreground",
                        )}
                    >
                        {item.label}
                    </Link>
                ))}
            </nav> */}
        </div>
    )
}
