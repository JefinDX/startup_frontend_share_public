import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import ReceiptsReview from "@/features/Admin/receipts/ReceiptsReview"

export default function AdminReceiptsReviewPage() {
  return (
    <div className="space-y-4">
      <Card>
        <div className="flex">
          <CardHeader>
            <CardTitle>Receipts Review</CardTitle>
            <CardDescription>Validate uploads, correct OCR if needed, and assign points.</CardDescription>
          </CardHeader>
        </div>
        <CardContent>
          <ReceiptsReview />
        </CardContent>
      </Card>
    </div>
  )
}
