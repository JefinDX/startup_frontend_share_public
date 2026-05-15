import { KPICards } from "@/components/partner-admin/kpi-cards"
import { SalesChart } from "@/components/partner-admin/sales-chart"
import { TopCustomers } from "@/components/partner-admin/top-customers"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import data from "@/data/partner/dashboardData"

export const dynamic = "force-dynamic"

const chartData = data?.salesTrend ?? []

const kpi = [
  { month: "Jan", receipts: 1200, points: 180_000 },
  { month: "Feb", receipts: 1380, points: 205_000 },
  { month: "Mar", receipts: 1600, points: 240_000 },
  { month: "Apr", receipts: 1710, points: 250_000 },
  { month: "May", receipts: 1820, points: 268_000 },
  { month: "Jun", receipts: 2130, points: 310_000 },
]

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-balance text-2xl font-semibold">Dashboard Overview</h1>
      <KPICards />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Daily/Weekly Sales Trend</CardTitle>
          </CardHeader>
          <CardContent>

            <SalesChart />

            {/* <ChartContainer config={{ points: { label: "points", color: "hsl(var(--chart-2))" }, }} className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={kpi}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="points" stroke="hsl(var(--color-points)" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer> */}

            {/* <ChartContainer config={{ points: { label: "points", color: "hsl(var(--chart-2))" }, }} className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="label" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="points" stroke="hsl(var(--color-points)" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer> */}

            {/* <ChartContainer config={{ points: { label: "points", color: "hsl(var(--chart-2))" }, }} className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={kpi}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="points" stroke="hsl(var(--color-points)" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer> */}

            {/* <ChartContainer config={{ points: { label: "points", color: "hsl(var(--chart-2))" }, }} className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={kpi}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="points" stroke="hsl(var(--color-points)" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer> */}

          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Current Loyalty Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center justify-between">
                <span className="text-muted-foreground">Current Tier Progress</span>
                <span className="font-medium">Gold • 72%</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-muted-foreground">Loyalty Index</span>
                <span className="font-medium">8.4 / 10</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-muted-foreground">Repeat Customer Rate</span>
                <span className="font-medium">36%</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top Spending Customers</CardTitle>
        </CardHeader>
        <CardContent>
          <TopCustomers />
        </CardContent>
      </Card>
    </div >
  )
}
