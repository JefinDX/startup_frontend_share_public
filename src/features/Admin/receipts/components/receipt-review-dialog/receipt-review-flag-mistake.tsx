import { Dispatch, SetStateAction } from "react";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ReceiptFlags } from "../../types/receipt";

type Props = {
    flaggedReceipts: string,
    setReceiptFlag: Dispatch<SetStateAction<ReceiptFlags>>,
}

export default function ReceiptReviewFlagMistake({ flaggedReceipts, setReceiptFlag }: Props) {
    return (
        <div className="space-y-2">
            <Label>Flag Receipt</Label>
            <Select
                value={flaggedReceipts}
                onValueChange={(value) => {
                    (value === "none") ? setReceiptFlag("") : setReceiptFlag(value as ReceiptFlags)
                }}>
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
        </div >
    )
}
