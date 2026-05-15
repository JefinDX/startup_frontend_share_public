// export type User = {
//     _id: string
//     name: string
//     email: string
//     partner_store_count: number
//     total_points_earned: number
//     // total_points_redeemed: number
//     // total_coupons_redeemed: number
//     total_receipts_count: number
//     total_total_spend: number
//     total_redeem_count: number
//     total_points_spent: number
//     total_claim_count: number
//     total_points_claimed: number
//     status: "ok" | "flagged"
// }

export type User = {
    _id: string,
    name: string,
    email: string,
    partner_store_count: number,
    total_points_earned: number,
    total_receipts_count: number,
    total_amount_spend: number,
    total_redeem_count: number,
    total_points_redeemed: number,
    total_claim_count: number,
    total_points_claimed: number
    status: "ok" | "flagged"
}

// export type UserDetailPerStore = {
//     _id: string
//     store_name: string
//     user_email: string
//     points_earned: number
//     // points_redeemed: number
//     // coupons_redeemed: number
//     receipts_count: number
//     total_spend: number
//     last_receipt_at: Date
//     // points_pending: number
// }

export type PartnerStoreDetails = {
    _id: string
    // coupons_redeemed: number
    created_at: Date
    last_receipt_at: Date
    points_earned: number
    // points_redeemed: number
    receipts_count: number
    store_name: string
    total_spend: number
    user_email: string
}

export type RedemptionData = {
    _id: string
    claimed_at: Date | null
    created_at: Date
    points_spent: number
    reward_id: string
    store_id: string | null
    user_email: string
    verification_code: string
}

export type ReceiptData = {
    _id: string
    review_status: string
    processing_status: string
    message_to_user: string
    store_name: string
    bill_amount: number
    reward_points: number
    created_at: Date
    bill_number: string
    reviewed_at: Date
}

export type UserDetails = {
    _id: string
    createdAt: Date
    // current_tier: string
    // device_info = {platform: '', model: '', lastKnownIp: ''}
    email: string
    // email_verified: boolean
    // family_name: string
    // given_name: string
    // kyc_verified: boolean
    // last_active :Date
    name: string
    // picture: string
    // referral_source: string
    reward_points: number
    reward_points_pending: number
    signup_date: string
    status: "active" | "suspend"
    // summary ={totalLifetimeSpend: 0, totalPointsEarned: 0, totalPointsRedeemed: 0, activeStoreCount: 0, fraudScore: 0}
    updated_at: Date
    updatedAt: Date
    partnerStoresDetails: PartnerStoreDetails[]
    redemptionsData: RedemptionData[]
    receiptsData: ReceiptData[]
}