import { selectedUser } from "../data/usersData";

export default function UserDetailsExpiringPoints() {
    return (
        <div className="space-y-3">
            <div className="font-semibold">Expiring Points Timeline</div>
            <div className="space-y-2">
                {selectedUser.expiringPointsTimeline.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                        <div className="flex-1">
                            <div className="text-sm font-medium">
                                {item.points} points expiring in {item.daysUntilExpiry} days
                            </div>
                            <div className="w-full bg-gray-300 rounded-full h-2 mt-2">
                                <div
                                    className={`h-2 rounded-full ${item.daysUntilExpiry < 15
                                        ? "bg-red-500"
                                        : item.daysUntilExpiry < 30
                                            ? "bg-orange-500"
                                            : "bg-yellow-500"
                                        }`}
                                    style={{ width: `${100 - (item.daysUntilExpiry / 100) * 100}%` }}
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}