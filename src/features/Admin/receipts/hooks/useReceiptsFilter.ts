import { useMemo, useState } from "react"
// import useFetchReceipts from "./useFetchReceipts"
import { Receipt, ReceiptStatus } from "../types/receipt"

export default function useReceiptsFilter(receipts: Receipt[], filterStatus: ReceiptStatus) {
    console.log("useReceiptsFilter triggered")
    // const { receipts, } = useFetchReceipts(filterStatus)
    const dateSort = filterStatus === "pending" ? "date-asc" : "date-desc"

    const [filterMerchant, setFilterMerchant] = useState("all")
    const [filterUser, setFilterUser] = useState("")
    const [filterDateFrom, setFilterDateFrom] = useState("")
    const [filterDateTo, setFilterDateTo] = useState("")
    const [sortBy, setSortBy] = useState(dateSort)

    const filteredReceipts = useMemo(() => {
        console.log("useReceiptsFilter filteredReceipts triggered")
        let result = receipts.filter((r) => r.review_status === filterStatus)

        if (filterMerchant !== "all") {
            result = result.filter((r) => r.store_name === filterMerchant)
        }
        if (filterUser) {
            result = result.filter((r) => r.user_email.toLowerCase().includes(filterUser.toLowerCase()))
        }
        if (filterDateFrom) {
            result = result.filter((r) => r.created_at >= filterDateFrom)
        }
        if (filterDateTo) {
            result = result.filter((r) => r.created_at <= filterDateTo)
        }

        result.sort((a, b) => {
            switch (sortBy) {
                case "date-asc":
                    return new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
                case "date-desc":
                    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
                case "amount-asc":
                    return a.bill_amount - b.bill_amount
                case "amount-desc":
                    return b.bill_amount - a.bill_amount
                case "user-asc":
                    return a.user_email.localeCompare(b.user_email)
                default:
                    return 0
            }
        })

        return result
    }, [receipts, filterMerchant, filterUser, filterDateFrom, filterDateTo, sortBy])

    return {
        filteredReceipts, filterMerchant, setFilterMerchant, filterUser, setFilterUser,
        filterDateFrom, setFilterDateFrom, filterDateTo, setFilterDateTo, sortBy, setSortBy
    }
}