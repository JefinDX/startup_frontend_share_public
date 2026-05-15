import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import useReceiptsFilter from "../hooks/useReceiptsFilter"
import { Receipt, ReceiptStatus } from "../types/receipt"

type ReceiptsReviewFilterProps = {
    receipts: Receipt[]
    approvalStatus: ReceiptStatus
}

export default function ReceiptsReviewFilter({ receipts, approvalStatus }: ReceiptsReviewFilterProps) {
    const { filterMerchant, filterUser, filterDateFrom, filterDateTo, sortBy,
        setFilterMerchant, setFilterUser, setFilterDateFrom, setFilterDateTo, setSortBy }
        = useReceiptsFilter(receipts, approvalStatus)

    const merchants = Array.from(new Set(receipts.map((r) => r.store_name)))

    return (
        <div className="bg-muted p-4 rounded-lg space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
                <div>
                    <Label className="text-xs">Merchant</Label>
                    <Select value={filterMerchant} onValueChange={setFilterMerchant}>
                        <SelectTrigger className="mt-1">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Merchants</SelectItem>
                            {merchants.map((m) => (
                                <SelectItem key={m} value={m}>
                                    {m}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div>
                    <Label className="text-xs">User</Label>
                    <Input
                        placeholder="Search user..."
                        value={filterUser}
                        onChange={(e) => setFilterUser(e.target.value)}
                        className="mt-1"
                    />
                </div>

                <div>
                    <Label className="text-xs">Date From</Label>
                    <Input
                        type="date"
                        value={filterDateFrom}
                        onChange={(e) => setFilterDateFrom(e.target.value)}
                        className="mt-1"
                    />
                </div>

                <div>
                    <Label className="text-xs">Date To</Label>
                    <Input
                        type="date"
                        value={filterDateTo}
                        onChange={(e) => setFilterDateTo(e.target.value)}
                        className="mt-1"
                    />
                </div>

                <div>
                    <Label className="text-xs">Sort By</Label>
                    <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="mt-1">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="date-desc">Date (Newest)</SelectItem>
                            <SelectItem value="date-asc">Date (Oldest)</SelectItem>
                            <SelectItem value="amount-desc">Amount (High)</SelectItem>
                            <SelectItem value="amount-asc">Amount (Low)</SelectItem>
                            <SelectItem value="user-asc">User (A-Z)</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
        </div>
    )
}