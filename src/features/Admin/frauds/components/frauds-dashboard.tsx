import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

type FraudsCountDashboardProps = {
    score: {
        label: string;
        count: number;
        color: string;
    }
}
export default function FraudsDashboard({ score }: FraudsCountDashboardProps) {
    return (
        <Card key={score.label}>
            <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm text-muted-foreground">{score.label}</p>
                        <p className="text-2xl font-bold mt-1">{score.count}</p>
                    </div>
                    <div className={`p-3 rounded-lg ${score.color}`}>
                        <TrendingUp className="w-5 h-5" />
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}