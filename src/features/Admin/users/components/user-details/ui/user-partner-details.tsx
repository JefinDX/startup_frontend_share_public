import { Table, TableHeader, TableRow, TableHead, TableBody } from "@/components/ui/table";
import { Separator } from "@radix-ui/react-separator";
import { PartnerStoreDetails } from "../../../types/usersTypes";

type UserPartnerDetailsProps = {
    selectedCustomer: PartnerStoreDetails
}

export default function UserPartnerDetails({ selectedCustomer }: UserPartnerDetailsProps) {
    return (
        <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
                <div>
                    <p className="text-sm text-muted-foreground">Total Receipts</p>
                    <p className="text-2xl font-bold">{selectedCustomer.receipts_count}</p>
                </div>
                <div>
                    <p className="text-sm text-muted-foreground">Points Earned</p>
                    <p className="text-2xl font-bold">{selectedCustomer.points_earned}</p>
                </div>
                <div>
                    <p className="text-sm text-muted-foreground">Last Receipt</p>
                    <p className="text-2xl font-bold">{new Date(selectedCustomer.last_receipt_at).toLocaleString()}</p>
                </div>
            </div>

            <Separator />

            <div>
                <h4 className="font-medium mb-3">Recent Receipts</h4>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                            <TableHead className="text-right">Items</TableHead>
                            <TableHead className="text-right">Points</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {/* {selectedCustomer && (selectedCustomer[selectedCustomer.id] || []).map((receipt) => (
                      <TableRow key={receipt.id}>
                        <TableCell>{receipt.date}</TableCell>
                        <TableCell className="text-right">${receipt.amount.toFixed(2)}</TableCell>
                        <TableCell className="text-right">{receipt.itemCount}</TableCell>
                        <TableCell className="text-right font-medium">{receipt.pointsEarned}</TableCell>
                      </TableRow>
                    ))} */}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}