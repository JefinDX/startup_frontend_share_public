import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { TableHeader, TableRow, TableHead, TableBody, Table, TableCell } from "@/components/ui/table";
import { Customer, UserReceipt } from "../types/partners";
import { useEffect, useState } from "react";
import { getPartnerCustomerDetails } from "../utils/BackendApiCalls";

type Props = {
    partnerId: string,
    selectedCustomer: Customer,
    setSelectedCustomer: React.Dispatch<React.SetStateAction<Customer | null>>
}

export function MerchantUserDetails(props: Props) {
    const [partnerCustomerDetails, setPartnerCustomerDetails] = useState<UserReceipt[] | null>(null)

    useEffect(() => {
        const getData = async () => {
            let response = await getPartnerCustomerDetails(props.partnerId, props.selectedCustomer.user_email);
            setPartnerCustomerDetails(response);
        };
        getData();
    }, []);


    return (
        <Dialog
            open={!!props.selectedCustomer}
            // onOpenChange={(open) => !open && props.setSelectedCustomer(null)}
            onOpenChange={() => props.setSelectedCustomer(null)}
        >
            {/* <DialogContent className="max-w-2xl"> */}
            <DialogContent className="min-w-[80vw] max-h-[98dvh]">
                <DialogHeader>
                    <DialogTitle>{props.selectedCustomer?.user_email} - Receipt History</DialogTitle>
                </DialogHeader>

                {props.selectedCustomer && (
                    <div className="space-y-4">
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <p className="text-sm text-muted-foreground">Total Receipts</p>
                                <p className="text-2xl font-bold">{props.selectedCustomer.receipts_count}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Points Earned</p>
                                <p className="text-2xl font-bold">{props.selectedCustomer.points_earned.toLocaleString()}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Last Receipt</p>
                                <p className="text-2xl font-bold">{new Date(props.selectedCustomer.last_receipt_at).toLocaleString()}</p>
                            </div>
                        </div>

                        <Separator />

                        <div>
                            <h4 className="font-medium mb-3">Recent Receipts</h4>
                            <div className="max-h-[500px] overflow-y-auto">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Submitted At</TableHead>
                                            <TableHead className="text-right">Amount</TableHead>
                                            {/* <TableHead className="text-right">Items</TableHead> */}
                                            <TableHead className="text-right">Points</TableHead>
                                            <TableHead>Reviewed At</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {partnerCustomerDetails && partnerCustomerDetails.map((receipt) => (
                                            <TableRow key={receipt._id}>
                                                <TableCell>{new Date(receipt.created_at).toLocaleString()}</TableCell>
                                                <TableCell className="text-right">{receipt.bill_amount}</TableCell>
                                                {/* <TableCell className="text-right">{receipt.itemCount}</TableCell> */}
                                                <TableCell className="text-right font-medium">{receipt.reward_points}</TableCell>
                                                <TableCell>{receipt.reviewed_at ? new Date(receipt.reviewed_at).toLocaleString() : ""}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    )
}