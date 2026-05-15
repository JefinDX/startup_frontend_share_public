export type ReceiptStatus = "pending" | "approved" | "rejected" | "auto rejected"

export type ReceiptFlags = "" | "duplicate" | "suspicious-user" | "invalid" | "other"

export type Receipt = {
  _id: string
  user_email: string
  store_name: string
  bill_amount: number
  reward_points: number
  created_at: string
  review_status: "pending" | "approved" | "rejected" | "auto rejected"
  receipts?: any[]
  auditLog?: {
    reviewedBy: string
    reviewedAt: string
    timeToReview: string
    device: string
    ipAddress: string
    remarks: string
  }
  // ocr: { store: string; date: string; total: number }
  // photos: string[]
}

export type PaginationMetaData = {
  page: number,
  limit: number,
  total: number,
  totalPages: number
}