import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, XAxis, YAxis } from "recharts"
import UserDetailsFunnel from "./components/offer-conversion"
import UserDetailsUsage from "./components/usage-details"
import UserDetailsEngagement from "./components/engagement"
import UserDetailsCategoryWiseSpending from "./components/category-spend"
import UserDetailsStoreWiseSpending from "./components/store-spend"
import UserDetailsVisitFrequency from "./components/visit-frequency"
import UserDetailsEarnRedeemTrend from "./components/earn-redeem-trend"
import UserDetailsExpiringPoints from "./components/expiring-points"
import OfferRedeemFunnel from "./components/offer-redeem"
import CouponRedemptionByCategory from "./components/coupon-redemption"

const kpi = [
    { month: "Jan", receipts: 1200, points: 180_000 },
    { month: "Feb", receipts: 1380, points: 205_000 },
    { month: "Mar", receipts: 1600, points: 240_000 },
    { month: "Apr", receipts: 1710, points: 250_000 },
    { month: "May", receipts: 1820, points: 268_000 },
    { month: "Jun", receipts: 2130, points: 310_000 },
]

export default function AdminAnalytics() {
    return (
        <>
            <Card className="col-span-1">
                <CardHeader>
                    <CardTitle>Receipts per Month</CardTitle>
                    <CardDescription>Operational volume trend</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer
                        config={{
                            receipts: { label: "Receipts", color: "var(--chart-1)" },
                        }}
                        className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={kpi}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <ChartTooltip content={<ChartTooltipContent />} />
                                <Bar dataKey="receipts" fill="hsl(var(--chart-1))" radius={6} />
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>

            <Card className="col-span-1">
                <CardHeader>
                    <CardTitle>Points Issued</CardTitle>
                    <CardDescription>Reward issuance trend</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer
                        config={{
                            points: { label: "Points", color: "hsl(var(--chart-2))" },
                        }}
                        className="h-[300px]"
                    >
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={kpi}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <ChartTooltip content={<ChartTooltipContent />} />
                                <Line type="monotone" dataKey="points" strokeWidth={2} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>

            <Card className="col-span-1">
                <CardHeader>
                    <CardTitle>Engagement Metrics</CardTitle>
                    {/* <CardDescription>Operational volume trend</CardDescription> */}
                </CardHeader>
                <CardContent>
                    <ChartContainer
                        config={{
                            receipts: { label: "Receipts", color: "var(--chart-1)" },
                        }}
                        className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <UserDetailsEngagement />
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>

            <Card className="col-span-1">
                <CardHeader>
                    <CardTitle>Offer Conversion Funnel</CardTitle>
                    {/* <CardDescription>Operational volume trend</CardDescription> */}
                </CardHeader>
                <CardContent>
                    <ChartContainer
                        config={{
                            receipts: { label: "Receipts", color: "var(--chart-1)" },
                        }}
                        className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <UserDetailsFunnel />
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>

            <Card className="col-span-1">
                <CardHeader>
                    <CardTitle>Usage by Time of Day</CardTitle>
                    {/* <CardDescription>Operational volume trend</CardDescription> */}
                </CardHeader>
                <CardContent>
                    <ChartContainer
                        config={{
                            receipts: { label: "Receipts", color: "var(--chart-1)" },
                        }}
                        className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <UserDetailsUsage />
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>

            <Card className="col-span-1">
                <CardHeader>
                    <CardTitle>Category-wise Spending</CardTitle>
                </CardHeader>
                <CardContent>
                    <ChartContainer
                        config={{
                            receipts: { label: "Receipts", color: "var(--chart-1)" },
                        }}
                        className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <UserDetailsCategoryWiseSpending />
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>

            <Card className="col-span-1">
                <CardHeader>
                    <CardTitle>Store-wise Spending</CardTitle>
                </CardHeader>
                <CardContent>
                    <ChartContainer
                        config={{
                            receipts: { label: "Receipts", color: "var(--chart-1)" },
                        }}
                        className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <UserDetailsStoreWiseSpending />
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>

            <Card className="col-span-1">
                <CardHeader>
                    <CardTitle>Visit Frequency Trend</CardTitle>
                </CardHeader>
                <CardContent>
                    <ChartContainer
                        config={{
                            receipts: { label: "Receipts", color: "var(--chart-1)" },
                        }}
                        className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <UserDetailsVisitFrequency />
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>

            <Card className="col-span-1">
                <CardHeader>
                    <CardTitle>Earn vs Redeem Trend (Monthly)</CardTitle>
                </CardHeader>
                <CardContent>
                    <ChartContainer
                        config={{
                            receipts: { label: "Receipts", color: "var(--chart-1)" },
                        }}
                        className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <UserDetailsEarnRedeemTrend />
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>

            <Card className="col-span-1">
                <CardHeader>
                    <CardTitle>Expiring Points Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                    <ChartContainer
                        config={{
                            receipts: { label: "Receipts", color: "var(--chart-1)" },
                        }}
                        className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <UserDetailsExpiringPoints />
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>


            <Card className="col-span-1">
                <CardHeader>
                    <CardTitle>Offer → Redeem Funnel</CardTitle>
                </CardHeader>
                <CardContent>
                    <ChartContainer
                        config={{
                            receipts: { label: "Receipts", color: "var(--chart-1)" },
                        }}
                        className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <OfferRedeemFunnel />
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>

            <Card className="col-span-1">
                <CardHeader>
                    <CardTitle>Coupon Redemption by Category</CardTitle>
                </CardHeader>
                <CardContent>
                    <ChartContainer
                        config={{
                            receipts: { label: "Receipts", color: "var(--chart-1)" },
                        }}
                        className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <CouponRedemptionByCategory />
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>
        </>
    )
}