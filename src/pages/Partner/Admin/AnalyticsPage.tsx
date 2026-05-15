"use client"

// import useSWR from "swr"
import { useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts"
import data from "@/data/partner/analytics"

// const fetcher = (url: string) => fetch(url).then((r) => r.json())

function toCSV(rows: any[], columns: string[]) {
  const header = columns.join(",")
  const body = rows
    .map((r) => columns.map((c) => JSON.stringify(r[c] ?? "", (_k, v) => v).replace('"', '""')).join(","))
    .join("\n")
  return `${header}\n${body}`
}

export default function AnalyticsPage() {
  // const { data } = useSWR("/api/analytics", fetcher)

  const exportCSV = (key: keyof typeof data) => {
    // const rows = (data?.[key] as string[]) ?? []
    const rows = (data?.[key as keyof typeof data] ?? [])
    if (!rows.length) return
    const columns = Object.keys(rows[0])
    const csv = toCSV(rows, columns)
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${String(key)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const redemptionRatio = useMemo(() => data?.redemptionVsEarning ?? [], [data])

  return (
    <div className="space-y-6">
      <h1 className="text-balance text-2xl font-semibold">Analytics & Reports</h1>

      <Card>
        <CardHeader className="flex items-center justify-between">
          <CardTitle>Customer Acquisition Trend</CardTitle>
          <Button size="sm" variant="secondary" onClick={() => exportCSV("acquisitionTrend")}>
            Export CSV
          </Button>
        </CardHeader>
        <CardContent className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data?.acquisitionTrend ?? []}>
              <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="4 4" />
              <XAxis dataKey="label" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip />
              <Line type="monotone" dataKey="newCustomers" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Retention / Repeat Visit</CardTitle>
            <Button size="sm" variant="secondary" onClick={() => exportCSV("retention")}>
              Export CSV
            </Button>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data?.retention ?? []}>
                <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="4 4" />
                <XAxis dataKey="label" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip />
                <Line type="monotone" dataKey="repeatRate" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Redemption vs Earning</CardTitle>
            <Button size="sm" variant="secondary" onClick={() => exportCSV("redemptionVsEarning")}>
              Export CSV
            </Button>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={redemptionRatio}>
                <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="4 4" />
                <XAxis dataKey="label" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip />
                <Legend />
                <Bar dataKey="issued" fill="hsl(var(--chart-3))" />
                <Bar dataKey="redeemed" fill="hsl(var(--chart-4))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Avg Basket Size (Loyal vs Non-loyal)</CardTitle>
            <Button size="sm" variant="secondary" onClick={() => exportCSV("avgBasketSize")}>
              Export CSV
            </Button>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.avgBasketSize ?? []}>
                <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="4 4" />
                <XAxis dataKey="segment" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip />
                <Bar dataKey="value" fill="hsl(var(--chart-5))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Campaign Performance</CardTitle>
            <Button size="sm" variant="secondary" onClick={() => exportCSV("campaignPerformance")}>
              Export CSV
            </Button>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.campaignPerformance ?? []}>
                <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="4 4" />
                <XAxis dataKey="title" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip />
                <Legend />
                <Bar dataKey="reach" fill="hsl(var(--chart-1))" />
                <Bar dataKey="redemptions" fill="hsl(var(--chart-2))" />
                <Bar dataKey="roi" fill="hsl(var(--chart-3))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
