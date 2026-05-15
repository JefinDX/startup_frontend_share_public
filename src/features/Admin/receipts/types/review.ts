export type AdditionalBillDataProps = {
    store_name: string;
    bill_number: null | string;
    bill_amount: number;
    reward_points: number;
}

export type ShowHideButtonDataProps = {
    status: "success" | "error"
    message?: string
    //   showApprove?: boolean
    //   showReject?: boolean
}