import { ChevronDown } from "lucide-react";
import { selectedUser } from "../../data/usersData";

export default function UserDetailsStores() {
    return (
        <div className="space-y-3">
            <div className="font-semibold">Store Drilldown</div>
            <div className="space-y-2">
                {selectedUser.storeInteractions.map((store) => (
                    <details key={store.storeId} className="bg-muted p-3 rounded-lg cursor-pointer group">
                        <summary className="flex items-center justify-between font-medium hover:text-primary">
                            <div className="flex-1">
                                <div>{store.storeName}</div>
                                <div className="text-xs text-muted-foreground">{store.category}</div>
                            </div>
                            <ChevronDown className="h-4 w-4 group-open:rotate-180 transition-transform" />
                        </summary>
                        <div className="mt-3 grid grid-cols-3 gap-2 text-sm">
                            <div>
                                <span className="text-muted-foreground">Visits:</span> {store.visits}
                            </div>
                            <div>
                                <span className="text-muted-foreground">Total Spend:</span> ₹{store.totalSpend}
                            </div>
                            <div>
                                <span className="text-muted-foreground">Points Earned:</span> {store.earnedPoints}
                            </div>
                            <div>
                                <span className="text-muted-foreground">Avg Bill:</span> ₹{store.averageBill}
                            </div>
                            <div>
                                <span className="text-muted-foreground">Items:</span> {store.itemsPurchased}
                            </div>
                            <div>
                                <span className="text-muted-foreground">Last Visit:</span> {store.lastVisit}
                            </div>
                        </div>
                    </details>
                ))}
            </div>
        </div>
    )
}