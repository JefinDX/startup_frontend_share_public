// import { UserDetailPerStore } from "../../types/usersTypes";

import { UserDetails } from "../../../types/usersTypes";

export default function QuickInfoCardsUserStats(props: { userData: UserDetails }) {
    const { userData } = props

    const partnerStoreTotals = userData.partnerStoresDetails.reduce((acc, user) => {
        acc.pointsEarned += user.points_earned;
        // acc.pointsRedeemed += user.points_redeemed;
        // acc.couponsRedeemed += user.coupons_redeemed;
        acc.receiptsCount += user.receipts_count;
        acc.totalSpend += user.total_spend;
        return acc;
    }, {
        pointsEarned: 0,
        // pointsRedeemed: 0,
        // couponsRedeemed: 0,
        receiptsCount: 0,
        totalSpend: 0
    });

    const redemptioDataTotals = userData.redemptionsData.reduce((acc, user) => {
        acc.pointsRedeemed += user.points_spent;
        acc.couponsClaimed += user.claimed_at ? 1 : 0;
        acc.pointsClaimed += user.claimed_at ? user.points_spent : 0;
        return acc;
    }, {
        pointsRedeemed: 0,
        couponsClaimed: 0,
        pointsClaimed: 0,
    });

    return (
        <div className="grid grid-cols-2 md:grid-cols-9 gap-4 mb-2 font-semibold">
            {/* IMP - Session related UI parts need to be added later */}
            {/* <div className="bg-muted p-3 rounded-lg">
                    <div className="text-xs text-muted-foreground">Last Active</div>
                    <div className="text-lg">{selectedUser.lastActive}</div>
                </div>
                <div className="bg-muted p-3 rounded-lg">
                    <div className="text-xs text-muted-foreground">Daily Sessions</div>
                    <div className="text-lg">{selectedUser.sessionCount.daily}</div>
                </div>
                <div className="bg-muted p-3 rounded-lg">
                    <div className="text-xs text-muted-foreground">Weekly Sessions</div>
                    <div className="text-lg">{selectedUser.sessionCount.weekly}</div>
                </div> */}
            <div className="bg-muted p-3 rounded-lg">
                <div className="text-xs text-muted-foreground">Stores Visited</div>
                <div className="text-lg">{userData.partnerStoresDetails.length}</div>
            </div>
            <div className="bg-muted p-3 rounded-lg">
                <div className="text-xs text-muted-foreground">Receipts Scanned</div>
                <div className="text-lg">{partnerStoreTotals.receiptsCount}</div>
            </div>
            <div className="bg-muted p-3 rounded-lg">
                <div className="text-xs text-muted-foreground">Total Spend</div>
                <div className="text-lg">₹{(partnerStoreTotals.totalSpend).toFixed(2)}</div>
            </div>
            {/* <div className="bg-muted p-3 rounded-lg">
                <div className="text-xs text-muted-foreground">Avg Bill</div>
                <div className="text-lg">₹{Math.round(partnerStoreTotals.totalSpend / partnerStoreTotals.receiptsCount)}</div>
            </div> */}
            <div className="bg-muted p-3 rounded-lg">
                <div className="text-xs text-muted-foreground">Points Earned</div>
                <div className="text-lg">{partnerStoreTotals.pointsEarned}</div>
            </div>
            <div className="bg-muted p-3 rounded-lg">
                <div className="text-xs text-muted-foreground">Points Redeemed</div>
                <div className="text-lg">{redemptioDataTotals.pointsRedeemed}</div>
            </div>
            <div className="bg-muted p-3 rounded-lg">
                <div className="text-xs text-muted-foreground">Points Claimed</div>
                <div className="text-lg">{redemptioDataTotals.pointsClaimed}</div>
            </div>
            <div className="bg-muted p-3 rounded-lg">
                <div className="text-xs text-muted-foreground">Points Balance</div>
                <div className="text-lg">{partnerStoreTotals.pointsEarned - redemptioDataTotals.pointsRedeemed}</div>
            </div>
            <div className="bg-muted p-3 rounded-lg">
                <div className="text-xs text-muted-foreground">Redeemed</div>
                <div className="text-lg">{userData.redemptionsData.length}</div>
            </div>
            <div className="bg-muted p-3 rounded-lg">
                <div className="text-xs text-muted-foreground">Claimed</div>
                <div className="text-lg">{redemptioDataTotals.couponsClaimed}</div>
            </div>

        </div>
    )
}