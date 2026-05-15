import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Receipt } from "../../types/receipt";

type ReceiptReviewBillNumberVerifyProps = {
    receipt: Receipt;
    billNumber: string;
    setBillNumber: (value: string) => void;
    billVerify: (billNumber: string, storeName: string) => Promise<void>,
}

export default function ReceiptReviewBillNumberVerify(props: ReceiptReviewBillNumberVerifyProps) {
    const { receipt, billNumber, setBillNumber, billVerify } = props

    return (
        <>
            <div className="space-y-2">
                <Label htmlFor={`store-${receipt._id}`}>Bill Number</Label>
                <Input id={`store-${receipt._id}`}
                    value={billNumber}
                    onChange={(e) =>
                        setBillNumber(e.target.value.trim().toUpperCase().replace(" ", ""))}
                    required
                />
            </div>
            <Button
                variant="outline"
                onClick={() => billVerify(billNumber, receipt.store_name)}>
                Verify Bill Number
            </Button>
        </>
    )
}