import { Separator } from "@radix-ui/react-separator";
import { ReceiptData, RedemptionData } from "../../types/usersTypes";
import PointsEarnHistory2 from "./ui/points-earn-history2";
import PointsRedeemHistory2 from "./ui/points-redeem-history2";

type UserDetailsRewardsProps = {
    receiptsData: ReceiptData[];
    redemptionsData: RedemptionData[]
}

export default function UserDetailsRewards({ receiptsData, redemptionsData }: UserDetailsRewardsProps) {
    return (
        <>
            <div className="space-y-3 mt-3">
                <div className="font-semibold">Points Redeem History</div>
                <div className="overflow-x-auto">
                    <PointsRedeemHistory2 redemptionData={redemptionsData} />
                </div>
            </div>
            <Separator />
            <div className="space-y-3 mt-3">
                <div className="font-semibold">Points Earn History</div>
                <div className="overflow-x-auto">
                    <PointsEarnHistory2 receiptsData={receiptsData} />
                </div>
            </div>
        </>
    )
}

// export default function UserDetailsRewards() {
//     return (
//         <>
//             <RewardsQuickInfoCardsStylish />
//             <Separator />
//             <div className="space-y-3">
//                 <div className="font-semibold">Points Earn History</div>
//                 <div className="overflow-x-auto">
//                     <PointsEarnHistory />
//                 </div>
//             </div>
//             <Separator />
//             <div className="space-y-3">
//                 <div className="font-semibold">Points Redeem History</div>
//                 <div className="overflow-x-auto">
//                     <PointsRedeemHistory />
//                 </div>
//             </div>
//             <Separator />
//             <div className="space-y-3">
//                 <div className="font-semibold">Rewards Claimed</div>
//                 <div className="space-y-2">
//                     {selectedUser.rewardRedemptions.map((item, idx) => (
//                         <div key={idx} className="bg-muted p-3 rounded-lg flex items-center justify-between">
//                             <div>
//                                 <div className="font-medium text-sm">{item.reward}</div>
//                                 <div className="text-xs text-muted-foreground">{item.date} • Claimed by {item.claimedBy}</div>
//                             </div>
//                             <div className="text-sm font-semibold text-orange-600">-{item.pointsCost} pts</div>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </>
//     )
// }