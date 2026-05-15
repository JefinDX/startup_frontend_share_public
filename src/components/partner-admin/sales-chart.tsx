import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "../ui/chart"
import data from "@/data/partner/dashboardData"

export function SalesChart() {
  const chartData = data?.salesTrend ?? []

  return (
    <ChartContainer config={{ points: { label: "points", color: "hsl(var(--chart-2))" }, }} className="h-[300px]">
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="4 4" />
            <XAxis dataKey="label" stroke="hsl(var(--muted-foreground))" />
            <YAxis stroke="hsl(var(--muted-foreground))" />
            {/* <Tooltip /> */}
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line type="monotone" dataKey="sales" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="points" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </ChartContainer>
  )
}
