import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MerchantDetail } from "../types/partners"

interface MerchantSummaryProps {
  merchant: MerchantDetail
}

export function MerchantSummary({ merchant }: MerchantSummaryProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-5 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{merchant.users_count.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Active customers</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Points Issued</CardTitle>
          </CardHeader>
          <CardContent>
            {/* <div className="text-2xl font-bold">{(merchant.points_issued / 1000).toFixed(1)}K</div> */}
            <div className="text-2xl font-bold">{merchant.points_issued}</div>
            <p className="text-xs text-muted-foreground mt-1">Total points in circulation</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Points Redeemed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {merchant.points_redeemed.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Total points redeemed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{merchant.transactions_count.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Total receipts processed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg Points/Transaction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(merchant.points_issued / merchant.transactions_count).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Points per receipt</p>
          </CardContent>
        </Card>

      </div>

      {/* <Card>
        <CardHeader>
          <CardTitle>Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Contact Person</p>
            <p className="font-medium">{merchant.contactPerson}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Email</p>
            <p className="font-medium">{merchant.email}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Phone</p>
            <p className="font-medium">{merchant.phone}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Address</p>
            <p className="font-medium">{merchant.address}</p>
          </div>
        </CardContent>
      </Card> */}
    </div>
  )
}
