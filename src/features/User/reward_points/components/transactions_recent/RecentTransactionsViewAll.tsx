import { cn } from "@/lib/utils"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription } from "@/components/ui/drawer"
import { useIsMobile } from "@/hooks/ui/use-mobile"
import { HeaderAndControls } from "./components/HeaderAndControls"
import { Body } from "./components/Body"
import useRecentTransactions from "../../hooks/useRecentTransactions"
import { useState } from "react"
import { PaginationControls } from "@/components/ui_custom/pagination-controls"
import RecentTransactionsEachItem from "./components/RecentTransactionsEachItem"
import { CardContent } from "@/components/ui/card"

interface Props {
    open: boolean
    onOpenChange: (open: boolean) => void
    className?: string
}

export function RecentTransactionsViewAll({ open, onOpenChange, className }: Props) {
    let isLoading = false
    let error = false

    const { recentTransactions } = useRecentTransactions()
    const isMobile = useIsMobile()

    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 10
    // React.useEffect(() => {
    //     setCurrentPage(1)
    // }, [query, category, sortKey])
    const totalPages = Math.ceil(recentTransactions.length / itemsPerPage)
    const recentTransactionsSlice = recentTransactions.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

    const handleOpenChange = (open: boolean) => {
        onOpenChange(open);
        if (!open) {
            setTimeout(() => {
                setCurrentPage(1);
            }, 500);
        }
    };

    // Return Drawer for mobile (full-height) and Dialog for desktop
    if (isMobile) {
        return (
            <Drawer open={open} onOpenChange={handleOpenChange} direction="bottom">
                <DrawerContent
                    className={cn(
                        "h-[100dvh] max-h-[100dvh] rounded-none p-0",
                        "data-[vaul-drawer-direction=bottom]:h-[100dvh] data-[vaul-drawer-direction=bottom]:max-h-[100dvh]",
                        className,
                    )}
                >
                    <DrawerHeader className="sr-only">
                        <DrawerTitle>Redeemed Rewards</DrawerTitle>
                        <DrawerDescription>Search, filter, and sort your redeemed recent transactions.</DrawerDescription>
                    </DrawerHeader>
                    <div className="flex h-full flex-col overflow-auto">
                        <HeaderAndControls onOpenChange={handleOpenChange} />
                        {/* <Body
                            isLoading={isLoading}
                            error={error}
                            // filteredSorted={filteredSorted}
                            filteredSorted={recentTransactions}
                        /> */}

                        {recentTransactions.length === 0 ? (
                            <div className="flex-1 overflow-y-auto">
                                <div className="flex h-full items-center justify-center px-6 text-center text-muted-foreground">
                                    No recent transactions.
                                </div>
                            </div>
                        ) : (
                            <CardContent className="space-y-4 overflow-auto">
                                {recentTransactionsSlice.map((transaction: any, index: number) => (
                                    <RecentTransactionsEachItem
                                        key={index}
                                        transaction={transaction}
                                    />
                                ))}
                            </CardContent>
                        )}
                    </div>

                    {recentTransactions.length > 0 && <PaginationControls
                        currentPage={currentPage}
                        totalPages={totalPages}
                        filteredSorted={recentTransactions}
                        setCurrentPage={setCurrentPage}
                    />}
                </DrawerContent>
            </Drawer>
        )
    }

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent
                className={cn("max-w-none w-screen h-[100dvh] rounded-none p-0 bg-background text-foreground", className)}
            >
                <div className="flex h-full flex-col overflow-auto">
                    {/* Keep semantic dialog header for accessibility, but visually rely on sticky app-bar above */}
                    <DialogHeader className="sr-only">
                        <DialogTitle>Redeemed Rewards</DialogTitle>
                        <DialogDescription>Search, filter, and sort your redeemed recent transactions.</DialogDescription>
                    </DialogHeader>

                    <HeaderAndControls onOpenChange={handleOpenChange} />
                    <Body
                        isLoading={isLoading}
                        error={error}
                        // filteredSorted={filteredSorted}
                        // filteredSorted={recentTransactions}
                        filteredSorted={recentTransactionsSlice}
                    />
                    {recentTransactions.length > 0 && <PaginationControls
                        currentPage={currentPage}
                        totalPages={totalPages}
                        filteredSorted={recentTransactions}
                        setCurrentPage={setCurrentPage}
                    />}

                    {/* Desktop footer only (mobile uses Close in header) */}
                    {/* <div className="border-t border-border px-4 py-3 md:px-6 md:py-4">
                        <div className="flex items-center justify-end gap-2">
                            <Button variant="secondary" onClick={() => onOpenChange(false)}>
                                Close
                            </Button>
                        </div>
                    </div> */}
                </div>
            </DialogContent>
        </Dialog>
    )
}
