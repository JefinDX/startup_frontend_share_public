import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, TicketCheck } from "lucide-react"
import { RewardsRedeemedDialog } from "./rewards_redeemed/RewardsRedeemed";
import { VerificationPending } from "./verification_pending/VerificationPending";
import { UserReceiptTransactionsType, UserRewardRedemptionsType } from "@/types/types";

interface Props {
    pointsPending: number,
    redeemedRewards: UserRewardRedemptionsType[],
    pendingTransactions: UserReceiptTransactionsType[]
}

export default function RewardPointStatsUser(props: Props) {
    const { pointsPending, redeemedRewards, pendingTransactions } = props

    const [open1, setOpen1] = useState(false)
    const [open2, setOpen2] = useState(false)

    return (
        <div className="grid grid-cols-2 gap-3" >
            <Card onClick={() => setOpen1(true)}>
                <CardContent className="p-4 text-center cursor-pointer">
                    <AlertCircle className="h-6 w-6 text-amber-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {pointsPending}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Points Pending Verification</div>
                </CardContent>
            </Card>

            <Card onClick={() => setOpen2(true)}>
                <CardContent className="p-4 text-center cursor-pointer">
                    <TicketCheck className="h-6 w-6 text-green-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {redeemedRewards.length}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Rewards Redeemed</div>
                </CardContent>
            </Card>

            <VerificationPending open={open1} onOpenChange={setOpen1} pendingTransactions={pendingTransactions} />
            <RewardsRedeemedDialog open={open2} onOpenChange={setOpen2} rewards={redeemedRewards} />
        </div >
    )
}