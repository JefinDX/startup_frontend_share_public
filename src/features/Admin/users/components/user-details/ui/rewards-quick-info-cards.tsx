import { selectedUser } from "../../../data/usersData";

export default function RewardsQuickInfoCardsStylish() {
    return (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-3 rounded-lg border border-blue-200">
                <div className="text-xs text-blue-600 font-semibold">Lifetime Earned</div>
                <div className="text-2xl font-bold text-blue-900">{selectedUser.lifetimePointsEarned}</div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-3 rounded-lg border border-green-200">
                <div className="text-xs text-green-600 font-semibold">Current Balance</div>
                <div className="text-2xl font-bold text-green-900">{selectedUser.currentPointBalance}</div>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-3 rounded-lg border border-orange-200">
                <div className="text-xs text-orange-600 font-semibold">Total Redeemed</div>
                <div className="text-2xl font-bold text-orange-900">{selectedUser.totalPointsRedeemed}</div>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-red-100 p-3 rounded-lg border border-red-200">
                <div className="text-xs text-red-600 font-semibold">Expiring Soon</div>
                <div className="text-2xl font-bold text-red-900">{selectedUser.pointsExpiringAmount}</div>
                <div className="text-xs text-red-600 mt-1">in {selectedUser.pointsExpiringDays} days</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-3 rounded-lg border border-purple-200">
                <div className="text-xs text-purple-600 font-semibold">Redemption Rate</div>
                <div className="text-2xl font-bold text-purple-900">
                    {Math.round((selectedUser.totalPointsRedeemed / selectedUser.lifetimePointsEarned) * 100)}%
                </div>
            </div>
        </div>
    )
}