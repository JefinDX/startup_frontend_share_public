import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Gift } from "lucide-react"

export function UserPointsCard() {
  // In a real app, this would come from an API or database
  const userPoints = 5000

  return (
    <Card className="bg-primary/5 border-primary/20">
      <CardHeader className="flex flex-row items-center gap-4 pb-2">
        <Gift className="h-8 w-8 text-primary" />
        <div>
          <CardTitle>Your Reward Points</CardTitle>
          <CardDescription>Redeem points for exclusive vouchers</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline">
          <span className="text-4xl font-bold text-primary">{userPoints.toLocaleString()}</span>
          <span className="ml-2 text-muted-foreground">points available</span>
        </div>
      </CardContent>
    </Card>
  )
}

