import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ReceiptReviewDialogeDetails } from "./receipt-review-dialoge-details";
import { Dispatch, SetStateAction, useState } from "react";
// import { verifyBillNumber } from "../utils/BackendApiCalls";
import { Receipt, ReceiptFlags, ReceiptStatus } from "../types/receipt";
import DisplayFullScreenReceipt from "./display-fullscreen-receipt";
import ReceiptReviewDialogFooter from "./receipt-review-dialog/receipt-review-dialog-footer";
import ReceiptReviewDialogAuditLog from "./receipt-review-dialog/receipt-review-dialog-auditlog";

import useReceiptReview from "../hooks/useReceiptReview";
import DialogCloseButton_custom from "@/components/ui_custom/DialogCloseButton";
import { ShowHideButtonDataProps } from "../types/review";

type Props = {
    receipt: Receipt;
    receiptStatus: ReceiptStatus;
    setReceipts: Dispatch<SetStateAction<Receipt[]>>;
    allStoresName: string[]
}

export default function ReceiptReviewDialog(props: Props) {
    // console.log("ReceiptReviewDialog triggered")
    // const { receipt, setReceipts, status, allStoresName } = props

    // const [flaggedReceipts, setFlaggedReceipts] = useState<Record<string, string>>({})
    const [receiptFlag, setReceiptFlag] = useState<ReceiptFlags>("")
    const [fullscreenReceiptId, setFullscreenReceiptId] = useState<string | null>(null)
    const [fullscreenPhotoIndex, setFullscreenPhotoIndex] = useState(0)
    const [isOpen, setIsOpen] = useState(false);
    const [showHideButtonData, setShowHideButtonData] = useState<ShowHideButtonDataProps | null>(null);

    const { setCorrectBillData, receiptReviewFn, billNumberVerifyFn } =
        useReceiptReview(props.receipt, props.setReceipts, setIsOpen, props.receiptStatus,
            setReceiptFlag, setShowHideButtonData)

    /*
    async function reject(id: string) {
        const isUpdated = await reviewReceipt(id, "rejected")
        // setReceipts((prev) =>
        //     prev.map((r) =>
        //         receipt_id === id
        //             ? {
        //                 ...r,
        //                 status: "rejected",
        //                 auditLog: {
        //                     reviewedBy: "Current Admin",
        //                     reviewedAt: new Date().toLocaleString(),
        //                     timeToReview: "2m 08s",
        //                     device: "Desktop",
        //                     ipAddress: "192.168.1.105",
        //                     remarks: remarks[id] || "Rejected",
        //                 },
        //             }
        //             : r,
        //     ),
        // )
        if (isUpdated) {
            toast({
                title: "Receipt Rejected",
                description: `Receipt ${id} has been rejected.${remarks[id] ? ` Reason: ${remarks[id]}` : ""}`,
                // variant: "destructive",
            })

            setReceipts(current => current.map(obj => {
                if (obj._id === id) {
                    return { ...obj, review_status: "rejected" };
                }
                return obj;
            }));
        } else {
            toast({
                title: "Error",
                description: "Something went wrong",
                variant: "destructive",
            })
        }
        setIsOpen(false)
    }
    */

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button size="sm" variant="outline">
                    View
                </Button>
            </DialogTrigger>

            {/* <DialogContent className="max-w-5xl h-full"> */}
            {/* <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto"> */}
            <DialogContent className="max-w-5xl [&>button:last-child]:hidden h-[99dvh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Receipt {props.receipt._id}</DialogTitle>
                    <DialogCloseButton_custom />
                </DialogHeader>

                <ReceiptReviewDialogeDetails
                    receipt={props.receipt}
                    setFullscreenReceiptId={setFullscreenReceiptId}
                    setFullscreenPhotoIndex={setFullscreenPhotoIndex}
                    // remarks={remarks}
                    // setRemarks={setRemarks}
                    receiptFlag={receiptFlag}
                    setReceiptFlag={setReceiptFlag}
                    billVerify={billNumberVerifyFn}
                    setCorrectBillData={setCorrectBillData}
                    allStoresName={props.allStoresName}
                    setShowHideButtonData={setShowHideButtonData}
                />

                {fullscreenReceiptId && (
                    <DisplayFullScreenReceipt
                        fullscreenReceiptId={fullscreenReceiptId}
                        setFullscreenReceiptId={setFullscreenReceiptId}
                        fullscreenPhotoIndex={fullscreenPhotoIndex}
                        setFullscreenPhotoIndex={setFullscreenPhotoIndex}
                        receipt={props.receipt}
                    />
                )}

                {props.receipt.auditLog && <>
                    <Separator />
                    <ReceiptReviewDialogAuditLog receipt={props.receipt} />
                </>}

                {
                    // showHideButtonData && (
                    <ReceiptReviewDialogFooter
                        receiptFlag={receiptFlag}
                        receiptId={props.receipt._id}
                        showHideButtonData={showHideButtonData}
                        receiptReviewFn={receiptReviewFn}
                    />
                    // )
                }
            </DialogContent>
        </Dialog>
    )
}