import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Collapsible, CollapsibleContent, CollapsibleTrigger, } from "@/components/ui/collapsible"
import { Receipt } from "../../types/receipt";

type ReceiptReviewDataCorrectionProps = {
    receipt: Receipt;
    setCorrectBillData: any;
    allStoresName: any[];
}

export default function ReceiptReviewDataCorrection(props: ReceiptReviewDataCorrectionProps) {
    const { receipt, setCorrectBillData, allStoresName } = props

    return (
        <Collapsible className="min-w-full space-y-2">
            <CollapsibleTrigger className="flex w-full items-center justify-between rounded-md bg-muted px-4 py-2 font-medium [&[data-state=open]>svg]:rotate-180">
                EDIT AUTO CAPTURED DATA
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 transition-transform duration-200"
                >
                    <path d="m6 9 6 6 6-6" />
                </svg>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-2">
                <>
                    <div className="space-y-2">
                        <Select
                            // value={r.store_name}
                            defaultValue={receipt.store_name}
                            onValueChange={(value) => setCorrectBillData((prev: any) => ({ ...prev, store_name: value }))}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select Correct Store" />
                            </SelectTrigger>
                            <SelectContent>
                                {allStoresName.map((item, i) =>
                                    <SelectItem key={i} value={item.store_name}>{item.store_name}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor={`total-${receipt._id}`}>Correct Total</Label>
                        <Input
                            id={`total-${receipt._id}`}
                            defaultValue={receipt.bill_amount}
                        />
                        {/* <Input
                            id={`total-${r._id}`}
                            defaultValue={r.bill_amount}
                            onChange={(value) => setCorrectBillData((prev: any) => ({ ...prev, bill_amount: value }))}
                        /> */}
                    </div>

                    {/* <div className="space-y-2">
                        <Label htmlFor={`remarks-${r._id}`}>Remarks</Label>
                        <Textarea
                            id={`remarks-${r._id}`}
                            value={remarks[r._id] || ""}
                            onChange={(e) => setRemarks((prev) => ({ ...prev, [r._id]: e.target.value }))}
                            placeholder="Multiple receipts detected / Invalid bill / etc."
                        />
                    </div> */}

                    {/* <div className="space-y-2">
                        <Label>Flag Receipt</Label>
                        <Select
                            value={flaggedReceipts[r._id] || "none"}
                            onValueChange={(value) => setFlaggedReceipts((prev) => ({ ...prev, [r._id]: value }))}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select reason..." />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="none">No flag</SelectItem>
                                <SelectItem value="duplicate">Duplicate Receipt</SelectItem>
                                <SelectItem value="suspicious-user">Suspicious User</SelectItem>
                                <SelectItem value="invalid">Invalid Bill</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                    </div> */}

                    {/* <div className="flex items-center gap-2">
                        <Badge variant="secondary">{r.store_name}</Badge>
                        <Badge variant="outline">{r.user_email}</Badge>
                    </div> */}
                </>
            </CollapsibleContent>
        </Collapsible>


    )
}