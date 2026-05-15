import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { ReceiptFlags, ReceiptStatus } from "../../types/receipt";

type ReceiptReviewDialogFooterProps = {
    receiptFlag: ReceiptFlags;
    receiptId: string;
    showHideButtonData: any;
    receiptReviewFn: (id: string, reviewStatus: ReceiptStatus, flagReceipt?: ReceiptFlags) => Promise<void>;
}

export default function ReceiptReviewDialogFooter(props: ReceiptReviewDialogFooterProps) {
    const { receiptFlag, receiptId, showHideButtonData, receiptReviewFn } = props

    return (
        <DialogFooter className="gap-2">
            {/* {flaggedReceipts && (
                <Button variant="destructive" onClick={() => console.log(`Escalated: ${r._id}`)}>
                    Escalate to Admin
                </Button>
            )} */}

            {receiptFlag && (
                <Button
                    className="mr-8"
                    variant="destructive"
                    onClick={() => receiptReviewFn(receiptId, "rejected", receiptFlag)}>
                    Reject
                </Button>
            )}

            {!receiptFlag && showHideButtonData?.status === "success" &&
                <Button
                    className="bg-green-700"
                    onClick={() => receiptReviewFn(receiptId, "approved")}>
                    Approve & Credit Points
                </Button>}
        </DialogFooter>
    )
}