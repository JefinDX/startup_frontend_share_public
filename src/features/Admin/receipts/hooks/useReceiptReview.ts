import { Dispatch, SetStateAction, useCallback, useState } from "react";
import { Receipt, ReceiptFlags, ReceiptStatus } from "../types/receipt";
import { reviewReceipt, verifyBillNumber } from "../utils/BackendApiCalls";
import { useToast } from "@/hooks/ui/use-toast";
import { AdditionalBillDataProps, ShowHideButtonDataProps } from "../types/review";

export default function useReceiptReview(
    receipt: Receipt,
    setReceipts: Dispatch<SetStateAction<Receipt[]>>,
    // closeDialog: Dispatch<SetStateAction<boolean>>
    setIsOpen: Dispatch<SetStateAction<boolean>>,
    receiptStatus: ReceiptStatus,
    // setReceiptFlag: Dispatch<SetStateAction<ReceiptFlags | null>>,
    setReceiptFlag: Dispatch<SetStateAction<ReceiptFlags>>,
    //setReceiptFlag: Dispatch<SetStateAction<ReceiptFlags>>,
    setShowHideButtonData: Dispatch<SetStateAction<ShowHideButtonDataProps | null>>
) {
    console.log("useReceiptReview triggered")
    const { toast } = useToast()
    // const { setReceipts } = useFetchReceipts(status)

    const [correctBillData, setCorrectBillData] = useState<AdditionalBillDataProps>({
        store_name: receipt.store_name,
        bill_number: null,
        bill_amount: receipt.bill_amount,
        reward_points: receipt.reward_points
    })

    /** receiptReview first */
    async function receiptReviewFn(receiptId: string, reviewStatus: ReceiptStatus, flagReceipt?: ReceiptFlags) {
        console.log("useReceiptReview receiptReview triggered")
        if (reviewStatus === "rejected" || correctBillData.bill_number !== null) {
            const apiData = { ...correctBillData, bill_number: correctBillData.bill_number }
            // const response = await reviewReceipt(id, reviewStatus, apiData, flagReceipt)
            const response = await reviewReceipt({
                receiptId: receiptId,
                reviewDecision: reviewStatus,
                crctBillData: apiData,
                flagReceipt
            })

            if (response.status === "success") {
                toast({
                    title: "Receipt " + reviewStatus,
                    description: `Receipt ${receiptId} has been ${reviewStatus === "approved" ?
                        "approved and points have been credited" : reviewStatus} `,
                })
                console.log("useReceiptReview receiptReview setReceipts triggered")
                setReceipts(current => current.map(obj => {
                    if (obj._id === receiptId) {
                        return { ...obj, review_status: reviewStatus };
                    }
                    return obj;
                }));
            } else {
                toast({
                    title: "Error",
                    description: response.message,
                    variant: "destructive",
                })
            }
            setIsOpen(false)
        } else {
            alert("BILL NUMBER IS MANDATORY")
        }

        /**
         * code by v0
         */
        // setReceipts((prev) =>
        //     prev.map((r) =>
        //         receipt_id === id
        //             ? {
        //                 ...r,
        //                 status: "approved",
        //                 auditLog: {
        //                     reviewedBy: "Current Admin",
        //                     reviewedAt: new Date().toLocaleString(),
        //                     timeToReview: "3m 12s",
        //                     device: "Desktop",
        //                     ipAddress: "192.168.1.105",
        //                     remarks: remarks[id] || "Approved",
        //                 },
        //             }
        //             : r,
        //     ),
        // )
    }

    async function billNumberVerifyFn(billNumber: string, storeName: string) {
        let data: ShowHideButtonDataProps = await verifyBillNumber(billNumber, storeName);
        // if (data && data.status == "success" && billNumber)
        if (data.status === "success" && billNumber) {
            setCorrectBillData((prev: any) => ({ ...prev, bill_number: billNumber }))
            setReceiptFlag("")
        }
        if (data.status === "error") {
            setReceiptFlag("duplicate")
            alert(data.message)
        }
        setShowHideButtonData(data)
    }

    /** receiptReview second */
    // const receiptReview = useCallback(async (id: string, reviewStatus: ReceiptStatus) => {
    //     console.log("useReceiptReview receiptReview triggered")
    //     if (correctBillData.bill_number !== null) {
    //         const apiData = { ...correctBillData, bill_number: correctBillData.bill_number }
    //         const response = await reviewReceipt(id, reviewStatus, apiData)
    //         if (response.status === "success") {
    //             toast({
    //                 title: "Receipt " + reviewStatus,
    //                 description: `Receipt ${id} has been ${reviewStatus === "approved" ?
    //                     "approved and points have been credited" : reviewStatus} `,
    //             })
    //             console.log("useReceiptReview receiptReview setReceipts triggered")
    //             setReceipts(current => current.map(obj => {
    //                 if (obj._id === id) {
    //                     return { ...obj, review_status: reviewStatus };
    //                 }
    //                 return obj;
    //             }));
    //         } else {
    //             toast({
    //                 title: "Error",
    //                 description: response.message,
    //                 variant: "destructive",
    //             })
    //         }
    //         setIsOpen(false)
    //     } else {
    //         alert("BILL NUMBER IS MANDATORY")
    //     }
    // }, [correctBillData.bill_amount, correctBillData.bill_number, correctBillData.reward_points, correctBillData.store_name])

    return { setCorrectBillData, receiptReviewFn, billNumberVerifyFn }
}

// import { Dispatch, SetStateAction, useState } from "react";
// import { Receipt, ReceiptStatus } from "../types/receipt";
// import { reviewReceipt } from "../utils/BackendApiCalls";
// import { useToast } from "@/hooks/use-toast";
// import useFetchReceipts from "./useFetchReceipts";

// type AdditionalBillDataProps = {
//     store_name: string;
//     bill_number: null | string;
//     bill_amount: number;
//     reward_points: number;
// }

// export default function useReceiptReview() {
//     const [correctBillData, setCorrectBillData] = useState()
//     async function receiptReview(id: string, reviewStatus: ReceiptStatus) {
//         const apiData = { ...correctBillData, bill_number: correctBillData.bill_number }
//         const response = await reviewReceipt(id, reviewStatus, apiData)
//         setReceipts(each => each.map(obj => {
//             if (obj._id === id) {
//                 return { ...obj, review_status: reviewStatus };
//             }
//             return obj;
//         }));
//     }
//     return { setCorrectBillData, receiptReview }
// }
