import { Receipt, ReceiptStatus } from "../types/receipt"

type ReceiptsResponse = {
    data: Receipt[],
    pagination: {
        page: number,
        limit: number,
        total: number,
        totalPages: number
    }
}

const getReceiptsBasedOnStatus = async (status: ReceiptStatus) => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/admin/receipts/status/` + status,
        {
            method: "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" }
        })
        .then(response => response.json())
        .then(res => {
            return res as Receipt[]
        })
}

const getReceiptsBasedOnStatusAndPagination = async (status: ReceiptStatus, page: number = 1, limit: number = 10) => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/admin/receipts/status/${status}?page=${page}&limit=${limit}`, {
        method: "GET",
        credentials: "include",
        headers: { "Content-Type": "application/json" }
    })
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch receipts");
            }
            return response.json();
        })
        .then(res => {
            // return {
            //     data: res as Receipt[],
            //     pagination: {
            //         page,
            //         limit,
            //         total: res.total || res.length, // Adjust based on your backend response structure
            //         totalPages: Math.ceil((res.total || res.length) / limit)
            //     }
            // };
            // return res;
            return res as ReceiptsResponse;
        });
}

type ReviewReceiptProps = {
    receiptId: string,
    reviewDecision: string,
    crctBillData: {
        store_name: string;
        bill_number: string | null;
        bill_amount: number;
        reward_points: number;
    },
    flagReceipt: string | undefined
}

// const reviewReceipt = (receiptId, reviewDecision, crctBillData, flagReceipt) => {
const reviewReceipt = ({ receiptId, reviewDecision, crctBillData, flagReceipt }: ReviewReceiptProps) => {
    // const reviewReceipt = (params: ReviewReceiptProps) => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/admin/receipts/review`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            receiptId,
            reviewDecision,
            crctBillData,
            flagReceipt
        })
    })
        .then(response => response.json())
        .then(res => {
            console.log(res)
            return res
        }).catch((err) => {
            return { status: "error", message: err.message }
        });
}

const getReceiptsOCR = async (uniqueName: string) => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/admin/receipts/images/` + uniqueName,
        {
            method: "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" }
        })
        .then(response => response.json())
        .then(res => {
            return res
        })
}

const verifyBillNumber = async (billNumber: string, storeName: string) => {
    if (!billNumber) return null

    return fetch(`${import.meta.env.VITE_BACKEND_URL}/admin/receipts/verify`,
        {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                billNumber,
                storeName
            })
        })
        .then(response => response.json())
        .then(res => {
            return res
        })
}

const getAllPartnerStoreNames = async () => {
    return fetch(`${import.meta.env.VITE_BACKEND_URL}/admin/partners/name`,
        {
            method: "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" }
        })
        .then(response => response.json())
        .then(res => {
            return res as string[]
        })
}

export {
    getReceiptsBasedOnStatus, reviewReceipt, getReceiptsOCR, verifyBillNumber,
    getAllPartnerStoreNames, getReceiptsBasedOnStatusAndPagination
}
