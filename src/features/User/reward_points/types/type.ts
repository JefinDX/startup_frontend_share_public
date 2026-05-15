export type RedeemedReward = {
    id: string
    title: string
    points: number
    category: string
    redeemedAt: string
}

// type ApiResponse = { rewards: RedeemedReward[] }

export type SortType = "date_desc" | "date_asc" | "points_desc" | "points_asc" | "title_asc" | "title_desc"