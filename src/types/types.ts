export type UserDataType = {
    userInfo: {
        reward_points: number | null,
        reward_points_pending: number,
        status: string
    },
    transactionsPending: UserReceiptTransactionsType[],
    transactionsRecent: UserReceiptTransactionsType[],
    rewardsRedeemed: UserRewardRedemptionsType[],
    rewardsAvailable: RewardsAvailableType[]
}

type RewardsAvailableType = {
    title: string,
    description: string,
    points: number,
    worth: number,
    category: string,
}

export type UserRewardRedemptionsType = {
    title: string,
    created_at: Date,
    points_spent: number,
    verification_code: string,
    claimed_at: Date,
    _id: string
}

export type UserReceiptTransactionsType = {
    review_status: string
    processing_status: "SUCCESS" | "ERROR",
    message_to_user: string,
    store_name: string,
    receipts: string[],
    ocr_ref: any[],
    user_email: string,
    bill_amount: number,
    reward_points: number,
    created_at: Date,
    bill_number: string,
    reviewed_at: Date
}
