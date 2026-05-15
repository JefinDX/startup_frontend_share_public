import { useState } from "react"
import { Tabs, TabsContent, } from "@/components/ui/tabs"
import { ReceiptsReviewTable } from "./components/receipts-review-table"
import { ReceiptsReviewTabs } from "./components/receipt-review-dialog/receipts-review-tabs"
import { ReceiptStatus } from "./types/receipt"

export default function ReceiptsReview() {
    const [tab, setTab] = useState<ReceiptStatus>("pending")
    const [showFilters, setShowFilters] = useState(false)

    return (
        <Tabs value={tab} onValueChange={(tab) => setTab(tab as ReceiptStatus)}>
            <ReceiptsReviewTabs showFilters={showFilters} setShowFilters={setShowFilters} />

            <TabsContent value="pending">
                <ReceiptsReviewTable receiptStatus="pending" showFilters={showFilters} />
            </TabsContent>
            <TabsContent value="approved">
                <ReceiptsReviewTable receiptStatus="approved" showFilters={showFilters} />
            </TabsContent>
            <TabsContent value="rejected">
                <ReceiptsReviewTable receiptStatus="rejected" showFilters={showFilters} />
            </TabsContent>
            <TabsContent value="auto rejected">
                <ReceiptsReviewTable receiptStatus="auto rejected" showFilters={showFilters} />
            </TabsContent>
            {/* <TabsContent value={tab}>
                <ReceiptsReviewTable status={tab} showFilters={showFilters} />
            </TabsContent> */}
        </Tabs>
    )
}
