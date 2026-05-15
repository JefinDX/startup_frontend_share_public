export type FLAG = {
    id: string;
    user: string;
    reason: string;
    receipts: number;
    status: string;
    riskScore: string;
    indicators: string[];
}

export type FLAG_from_DB = {
    _id: string;
    receipt_id: string
    review_decision: string,
    user_email: string
    store_name: string
    flag: string
    created_at: Date
    status: FRAUD_STATUS
}

export type FRAUD_STATUS = "open" | "closed" | "deffered"