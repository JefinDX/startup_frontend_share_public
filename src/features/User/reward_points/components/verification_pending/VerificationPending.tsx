import { cn } from "@/lib/utils"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription } from "@/components/ui/drawer"
import { useIsMobile } from "@/hooks/ui/use-mobile"
import { HeaderAndControls } from "./components/HeaderAndControls"
import { Body } from "./components/Body"
import { PaginationControls } from "@/components/ui_custom/pagination-controls"
import { useState } from "react"
import { UserReceiptTransactionsType } from "@/types/types"
// import usePendingForVerification from "../../hooks/usePendingForVerification"

interface Props {
    open: boolean
    pendingTransactions: UserReceiptTransactionsType[]
    onOpenChange: (open: boolean) => void
    className?: string
}

export function VerificationPending({ open, pendingTransactions, onOpenChange, className }: Props) {
    // const { pendingTransactions } = usePendingForVerification()
    const isMobile = useIsMobile()

    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 10
    const totalPages = Math.ceil(pendingTransactions.length / itemsPerPage)
    const pendingTransactionsSlice = pendingTransactions.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

    // Return Drawer for mobile (full-height) and Dialog for desktop
    if (isMobile) {
        return (
            <Drawer open={open} onOpenChange={onOpenChange} direction="bottom">
                <DrawerContent
                    className={cn(
                        "h-[100dvh] max-h-[100dvh] rounded-none p-0",
                        "data-[vaul-drawer-direction=bottom]:h-[100dvh] data-[vaul-drawer-direction=bottom]:max-h-[100dvh]",
                        className,
                    )}
                >
                    <DrawerHeader className="sr-only">
                        <DrawerTitle>Pending for Verification</DrawerTitle>
                        {/* <DrawerDescription>Search, filter, and sort your redeemed recent transactions.</DrawerDescription> */}
                        <DrawerDescription>your redeemed recent transactions.</DrawerDescription>
                    </DrawerHeader>
                    <div className="flex h-full flex-col overflow-auto">
                        <HeaderAndControls onOpenChange={onOpenChange} />
                        <Body recentTransactions={pendingTransactionsSlice} />
                    </div>
                    {pendingTransactions.length > 0 && <PaginationControls
                        currentPage={currentPage}
                        totalPages={totalPages}
                        filteredSorted={pendingTransactions}
                        setCurrentPage={setCurrentPage}
                    />}
                </DrawerContent>
            </Drawer>
        )
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                className={cn("max-w-none w-screen h-[100dvh] rounded-none p-0 bg-background text-foreground", className)}
            >
                {/* <div className="flex h-full flex-col"> */}
                <div className="flex h-[100dvh] flex-col">
                    {/* Keep semantic dialog header for accessibility, but visually rely on sticky app-bar above */}
                    <DialogHeader className="sr-only">
                        <DialogTitle>Pending for Verification</DialogTitle>
                        <DialogDescription>Search, filter, and sort your redeemed recent transactions.</DialogDescription>
                    </DialogHeader>

                    <HeaderAndControls onOpenChange={onOpenChange} />
                    <Body recentTransactions={pendingTransactions} />

                    {/* Desktop footer only (mobile uses Close in header) */}
                    {/* <div className="border-t border-border px-4 py-3 md:px-6 md:py-4">
                        <div className="flex items-center justify-end gap-2">
                            <Button variant="secondary" onClick={() => onOpenChange(false)}>
                                Close
                            </Button>
                        </div>
                    </div> */}

                    {pendingTransactions.length > 0 && <PaginationControls
                        currentPage={currentPage}
                        totalPages={totalPages}
                        filteredSorted={pendingTransactions}
                        setCurrentPage={setCurrentPage}
                    />}
                </div>
            </DialogContent>
        </Dialog>
    )
}
