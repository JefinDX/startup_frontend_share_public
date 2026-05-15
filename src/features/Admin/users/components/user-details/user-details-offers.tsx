import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { selectedUser } from "../../data/usersData";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

export default function UserDetailsOffers() {
    return (
        <>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-3 rounded-lg border border-blue-200">
                    <div className="text-xs text-blue-600 font-semibold">Offers Viewed</div>
                    <div className="text-2xl font-bold text-blue-900">{selectedUser.offersViewed}</div>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-3 rounded-lg border border-purple-200">
                    <div className="text-xs text-purple-600 font-semibold">Offers Saved</div>
                    <div className="text-2xl font-bold text-purple-900">{selectedUser.offersSaved}</div>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-3 rounded-lg border border-green-200">
                    <div className="text-xs text-green-600 font-semibold">Offers Redeemed</div>
                    <div className="text-2xl font-bold text-green-900">{selectedUser.offersRedeemed}</div>
                </div>
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-3 rounded-lg border border-orange-200">
                    <div className="text-xs text-orange-600 font-semibold">Usage Rate</div>
                    <div className="text-2xl font-bold text-orange-900">{selectedUser.couponUsageRate}%</div>
                </div>
                <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-3 rounded-lg border border-pink-200">
                    <div className="text-xs text-pink-600 font-semibold">Avg Response Time</div>
                    <div className="text-2xl font-bold text-pink-900">{selectedUser.avgResponseTimeHours}h</div>
                </div>
            </div>

            <Separator />

            <div className="space-y-2">
                <div className="font-semibold">Most Interacted Category</div>
                <Badge variant="outline" className="text-base py-2 px-3">
                    {selectedUser.mostInteractedOfferCategory}
                </Badge>
            </div>

            <Separator />

            <div className="space-y-3">
                <div className="font-semibold">Offer Interaction History</div>
                <div className="overflow-x-auto">
                    <Table className="text-xs">
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Offer Name</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Action</TableHead>
                                <TableHead className="text-right">Points Cost</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {selectedUser.offerInteractionHistory.map((item, idx) => (
                                <TableRow key={idx}>
                                    <TableCell>{item.date}</TableCell>
                                    <TableCell className="font-medium">{item.offerName}</TableCell>
                                    <TableCell>{item.category}</TableCell>
                                    <TableCell>
                                        <Badge
                                            variant="outline"
                                            className={
                                                item.action === "redeemed"
                                                    ? "text-green-700 border-green-200 bg-green-50"
                                                    : item.action === "saved"
                                                        ? "text-purple-700 border-purple-200 bg-purple-50"
                                                        : "text-blue-700 border-blue-200 bg-blue-50"
                                            }
                                        >
                                            {item.action.charAt(0).toUpperCase() + item.action.slice(1)}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right font-semibold">
                                        {item.pointsCost ? `-${item.pointsCost}` : "-"}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </>
    )
}