import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import { Badge } from "../ui/badge"
import { Progress } from "../ui/progress"
import { useState } from "react"

export default function TierStatusUser() {
    const [tier, setTier] = useState("Gold")
    const [points, setPoints] = useState(2450)
    const [nextTierPoints, setNextTierPoints] = useState(3000)

    return (
        <Card className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0">
            <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <Star className="h-5 w-5" />
                        <span className="font-semibold">{tier} Member</span>
                    </div>
                    <Badge variant="secondary" className="bg-white/20 text-white border-0">
                        Level 3
                    </Badge>
                </div>
                <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span>Progress to Platinum</span>
                        <span>{nextTierPoints - points} points to go</span>
                    </div>
                    <Progress value={(points / nextTierPoints) * 100} className="h-2 bg-white/20" />
                </div>
            </CardContent>
        </Card>
    )
}