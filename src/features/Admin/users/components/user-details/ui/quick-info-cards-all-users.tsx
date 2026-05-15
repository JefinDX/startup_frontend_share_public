import { User } from "../../../types/usersTypes";

export default function QuickInfoCardsAllUsersStats(props: { allUsers: User[]; }) {
    const { allUsers } = props

    const allUsersTotals = allUsers.reduce((acc, user) => {
        acc.receiptsCount += user.total_receipts_count;
        acc.pointsEarned += user.total_points_earned;
        acc.totalSpend += user.total_amount_spend;
        // acc.pointsRedeemed += user.total_points_redeemed;
        // acc.couponsRedeemed += user.total_coupons_redeemed;
        acc.redeemCount += user.total_redeem_count;
        acc.pointsRedeemed += user.total_points_redeemed;
        acc.claimCount += user.total_claim_count;
        acc.pointsClaimed += user.total_points_claimed;
        return acc;
    }, {
        pointsEarned: 0,
        // pointsRedeemed: 0,
        // couponsRedeemed: 0,
        receiptsCount: 0,
        totalSpend: 0,
        redeemCount: 0,
        claimCount: 0,
        pointsRedeemed: 0,
        pointsClaimed: 0,
    });

    return (
        <div className="grid grid-cols-2 md:grid-cols-8 gap-4 mb-2 font-semibold">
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

            {/* THIS NOT REQUIRED WHEN LOOKING AT ALL USERS */}
            {/* <div className="bg-muted p-3 rounded-lg">
                <div className="text-xs text-muted-foreground">Stores Visited</div>
                <div className="text-lg">{allUsersTotals.length}</div>
            </div> */}
            <div className="bg-muted p-3 rounded-lg">
                <div className="text-xs text-muted-foreground">Total Users</div>
                <div className="text-lg">{allUsers.length}</div>
            </div>
            <div className="bg-muted p-3 rounded-lg">
                <div className="text-xs text-muted-foreground">Receipts Scanned</div>
                <div className="text-lg">{allUsersTotals.receiptsCount}</div>
            </div>
            <div className="bg-muted p-3 rounded-lg">
                <div className="text-xs text-muted-foreground">Total Amount</div>
                <div className="text-lg">₹{(allUsersTotals.totalSpend).toFixed(2)}</div>
            </div>
            {/* <div className="bg-muted p-3 rounded-lg">
                <div className="text-xs text-muted-foreground">Avg Bill</div>
                <div className="text-lg">₹{Math.round(allUsersTotals.totalSpend / allUsersTotals.receiptsCount)}</div>
            </div> */}
            <div className="bg-muted p-3 rounded-lg">
                <div className="text-xs text-muted-foreground">Total Points</div>
                <div className="text-lg">{allUsersTotals.pointsEarned}</div>
            </div>
            <div className="bg-muted p-3 rounded-lg">
                <div className="text-xs text-muted-foreground">Points Redeemed</div>
                <div className="text-lg">{allUsersTotals.pointsRedeemed}</div>
            </div>
            <div className="bg-muted p-3 rounded-lg">
                <div className="text-xs text-muted-foreground">Points Claimed</div>
                <div className="text-lg">{allUsersTotals.pointsClaimed}</div>
            </div>
            <div className="bg-muted p-3 rounded-lg">
                <div className="text-xs text-muted-foreground">Coupons</div>
                <div className="text-lg">{allUsersTotals.redeemCount}</div>
            </div>
            <div className="bg-muted p-3 rounded-lg">
                <div className="text-xs text-muted-foreground">Coupons Claimed</div>
                <div className="text-lg">{allUsersTotals.claimCount}</div>
            </div>

            {/* IMP - confused in calculating balance.. Claimed & Redeemed doubt */}
            {/* <div className="bg-muted p-3 rounded-lg">
                <div className="text-xs text-muted-foreground">Points Balance</div>
                <div className="text-lg">{allUsersTotals.pointsEarned - allUsersTotals.pointsRedeemed}</div>
            </div> */}

        </div>
    )
}