import { cn } from "@/lib/utils"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
// import { Button } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription } from "@/components/ui/drawer"
import { useIsMobile } from "@/hooks/ui/use-mobile"
import RedeemRewardQR from "./RedeemRewardQR"
import { HeaderAndControls } from "./components/HeaderAndControls"
import { Body } from "./components/Body"
import useRewardsRedeemed from "./hooks/useRewardsRedeemed"
import { PaginationControls } from "@/components/ui_custom/pagination-controls"
import { useState } from "react"
import { UserRewardRedemptionsType } from "@/types/types"

interface Props {
    open: boolean
    onOpenChange: (open: boolean) => void
    rewards: UserRewardRedemptionsType[];
    className?: string
}

export function RewardsRedeemedDialog({ open, onOpenChange, rewards, className }: Props) {
    const { filteredSorted, showQR, setShowQR } = useRewardsRedeemed(rewards)
    const isMobile = useIsMobile()

    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 10
    const totalPages = Math.ceil(filteredSorted.length / itemsPerPage)
    const filteredRewardsSlice = filteredSorted.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

    let isLoading = false
    let error = false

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
                        <DrawerTitle>Rewards Redeemed</DrawerTitle>
                        {/* <DrawerDescription>Search, filter, and sort your redeemed rewards.</DrawerDescription> */}
                        <DrawerDescription>your redeemed rewards.</DrawerDescription>
                    </DrawerHeader>
                    {/* <div className="flex h-full flex-col"> */}
                    {/* <div className="flex h-dvh flex-col"> */}
                    {/* <div className="flex h-full flex-col"> */}
                    <div className="flex h-full flex-col overflow-auto">
                        <HeaderAndControls onOpenChange={onOpenChange} />
                        <Body
                            isLoading={isLoading}
                            error={error}
                            filteredSorted={filteredRewardsSlice}
                            setShowQR={setShowQR}
                        />
                        {/* {filteredSorted.length > 0 && <PaginationControls
                            currentPage={currentPage}
                            totalPages={totalPages}
                            filteredSorted={filteredSorted}
                            setCurrentPage={setCurrentPage}
                        />} */}
                    </div>
                    {filteredSorted.length > 0 && <PaginationControls
                        currentPage={currentPage}
                        totalPages={totalPages}
                        filteredSorted={filteredSorted}
                        setCurrentPage={setCurrentPage}
                    />}
                </DrawerContent>
                {showQR && <RedeemRewardQR setShowQR={setShowQR} qrValue={showQR} />}
            </Drawer>
        )
    }

    // Else return for large screen
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                // className={cn("max-w-none w-screen h-[100dvh] rounded-none p-0 bg-background text-foreground", className)}
                className={cn("max-w-none w-screen rounded-none p-0 bg-background text-foreground", className)}
            >
                {/* <div className="flex h-full flex-col"> */}
                <div className="flex h-[100dvh] flex-col">
                    {/* Keep semantic dialog header for accessibility, but visually rely on sticky app-bar above */}
                    <DialogHeader className="sr-only">
                        <DialogTitle>Rewards Redeemed</DialogTitle>
                        <DialogDescription>Search, filter, and sort your redeemed rewards.</DialogDescription>
                    </DialogHeader>

                    <HeaderAndControls onOpenChange={onOpenChange} />
                    <Body
                        isLoading={isLoading}
                        error={error}
                        filteredSorted={filteredRewardsSlice}
                        setShowQR={setShowQR}
                    />
                    {filteredSorted.length > 0 && <PaginationControls
                        currentPage={currentPage}
                        totalPages={totalPages}
                        filteredSorted={filteredSorted}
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
            {showQR && <RedeemRewardQR setShowQR={setShowQR} qrValue={showQR} />}
        </Dialog>
    )
}
