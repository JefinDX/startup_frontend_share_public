import { Card, CardContent } from "../ui/card";
import { Gift, TrendingUp, BarChart3, Store } from "lucide-react"

export default function QuickStatsUser() {
    return (
        <div className="grid grid-cols-4 gap-3">
            <Card>
                <CardContent className="p-4 text-center">
                    <TrendingUp className="h-6 w-6 text-green-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">12</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">This Month</div>
                </CardContent>
            </Card>
            <Card>
                <CardContent className="p-4 text-center">
                    <Gift className="h-6 w-6 text-purple-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">5</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Rewards Used</div>
                </CardContent>
            </Card>
            {/* <a href="/points"> */}
            <Card className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer">
                <CardContent className="p-4 text-center">
                    <BarChart3 className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">+385</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">View Details</div>
                </CardContent>
            </Card>
            {/* </a> */}
            {/* <a href="/retailers"> */}
            <Card className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer">
                <CardContent className="p-4 text-center">
                    <Store className="h-6 w-6 text-orange-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">24</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Partners</div>
                </CardContent>
            </Card>
            {/* </a> */}
        </div>
    )
}