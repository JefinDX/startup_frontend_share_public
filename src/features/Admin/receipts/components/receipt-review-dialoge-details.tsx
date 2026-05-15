import { Dispatch, SetStateAction, useState } from "react";
import { Separator } from "@/components/ui/separator"
import { Receipt, ReceiptFlags } from "../types/receipt";
import ReceiptOCRData from "./receipt-review-dialog/receipt-ocr-data";
import ReceiptSummary from "./receipt-review-dialog/receipt-summary";
import ReceiptReviewDataCorrection from "./receipt-review-dialog/receipt-review-data-correction";
import ReceiptReviewImage from "./receipt-review-dialog/receipt-review-image";
import ReceiptReviewBillNumberVerify from "./receipt-review-dialog/receipt-review-bill-number-verify";
import ReceiptReviewFlagMistake from "./receipt-review-dialog/receipt-review-flag-mistake";

type ReceiptDetailsProps = {
    receipt: Receipt,
    // getSelectedPhotoIndex: (receiptId: string) => number,
    // setSelectedPhoto: (receiptId: string, index: number) => void,
    setFullscreenReceiptId: Dispatch<SetStateAction<string | null>>,
    setFullscreenPhotoIndex: Dispatch<SetStateAction<number>>,
    // remarks: Record<string, string>,
    // setRemarks: Dispatch<SetStateAction<Record<string, string>>>,
    // flaggedReceipts: Record<string, string>,
    // setFlaggedReceipts: Dispatch<SetStateAction<Record<string, string>>>,
    receiptFlag: string,
    setReceiptFlag: Dispatch<SetStateAction<ReceiptFlags>>,
    billVerify: (billNumber: string, storeName: string) => Promise<void>,
    setCorrectBillData: Dispatch<SetStateAction<any>>,
    allStoresName: any[],
    setShowHideButtonData: Dispatch<SetStateAction<any>>,
}

export function ReceiptReviewDialogeDetails(props: ReceiptDetailsProps) {
    const { receipt, setFullscreenReceiptId, setFullscreenPhotoIndex, billVerify, setCorrectBillData,
        allStoresName, setShowHideButtonData, receiptFlag, setReceiptFlag } = props

    const [billNumber, setBillNumber] = useState("")
    const setBillNumberHelper = (value: string) => {
        setShowHideButtonData(null)
        setBillNumber(value)
    }

    // const [remarks, setRemarks] = useState<Record<string, string>>({})
    const [selectedPhotos, setSelectedPhotos] = useState<Record<string, number>>({})

    function getSelectedPhotoIndex(receiptId: string): number {
        return selectedPhotos[receiptId] ?? 0
    }

    function setSelectedPhoto(receiptId: string, index: number) {
        setSelectedPhotos((prev) => ({ ...prev, [receiptId]: index }))
    }

    return (
        <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2 space-y-3 overflow-auto h-[80vh]">
                <ReceiptReviewImage receipt={receipt}
                    getSelectedPhotoIndex={getSelectedPhotoIndex}
                    setSelectedPhoto={setSelectedPhoto}
                    setFullscreenReceiptId={setFullscreenReceiptId}
                    setFullscreenPhotoIndex={setFullscreenPhotoIndex}
                />
            </div>

            <div className="space-y-3">

                <ReceiptOCRData uniqueName={receipt.receipts?.at(getSelectedPhotoIndex(receipt._id))} />
                <Separator />
                <ReceiptReviewDataCorrection
                    receipt={receipt}
                    setCorrectBillData={setCorrectBillData}
                    allStoresName={allStoresName}
                />
                <Separator />
                <ReceiptSummary receipt={receipt} />
                <Separator />

                <ReceiptReviewBillNumberVerify
                    receipt={receipt}
                    billNumber={billNumber}
                    // setBillNumber={setBillNumber}
                    setBillNumber={setBillNumberHelper}
                    billVerify={billVerify}
                />
                <Separator />
                <ReceiptReviewFlagMistake
                    flaggedReceipts={receiptFlag}
                    setReceiptFlag={setReceiptFlag}
                />
            </div>
        </div >
    )
}