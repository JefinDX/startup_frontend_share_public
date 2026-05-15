import { Link, Outlet } from "react-router-dom";
// import type { ReactNode } from "react"
import { Sidebar } from "@/components/partner-admin/sidebar"
import { MobileNav } from "@/components/partner-admin/mobile-nav"
import BottomNav from "@/components/partner-admin/bottom-nav"

// export default function PartnerAdminLayout({ children }: { children: ReactNode }) {
export default function PartnerAdminLayout() {
    return (
        <div className="min-h-dvh bg-background text-foreground">
            <div className="mx-auto flex w-full">
                <aside className="hidden shrink-0 border-r md:block" aria-label="Sidebar">
                    <Sidebar />
                </aside>
                <main className="flex-1">
                    <header className="sticky top-0 z-10 border-b bg-card/80 backdrop-blur supports-[backdrop-filter]:bg-card/60">
                        <a
                            href="#content"
                            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2"
                        >
                            Skip to content
                        </a>
                        <div className="flex items-center justify-between px-4 py-3 md:px-6">
                            <div className="flex items-center gap-3">
                                <div className="md:hidden">
                                    <MobileNav />
                                </div>
                                <Link to="/admin" className="font-semibold">
                                    Merchant Admin
                                </Link>
                                <span className="text-xs text-muted-foreground">Unified Rewards</span>
                            </div>
                            <nav aria-label="Secondary">
                                <ul className="flex items-center gap-2 text-sm">
                                    <li>
                                        <Link className="text-muted-foreground hover:text-foreground" to="/admin/settings">
                                            Settings
                                        </Link>
                                    </li>
                                </ul>
                            </nav>
                        </div>
                    </header>
                    <div id="content" className="px-4 py-6 pb-20 md:px-6 md:pb-6">
                        {/* {children} */}
                        <Outlet />
                    </div>
                    <BottomNav />
                </main>
            </div>
        </div>
    )
}
