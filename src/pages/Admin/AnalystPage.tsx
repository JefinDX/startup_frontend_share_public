"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line, Legend } from "recharts"

type Row = {
  merchant: string
  date: string
  activeUsers: number
  dormantUsers: number
  redemptions: number
  scans: number
  roi: number
}

const dataset: Row[] = [
  {
    merchant: "CoffeeClub",
    date: "2025-09-01",
    activeUsers: 1200,
    dormantUsers: 300,
    redemptions: 450,
    scans: 1200,
    roi: 2.4,
  },
  {
    merchant: "CoffeeClub",
    date: "2025-10-01",
    activeUsers: 1450,
    dormantUsers: 280,
    redemptions: 520,
    scans: 1500,
    roi: 2.7,
  },
  {
    merchant: "UrbanMart",
    date: "2025-09-01",
    activeUsers: 800,
    dormantUsers: 220,
    redemptions: 260,
    scans: 900,
    roi: 1.9,
  },
  {
    merchant: "UrbanMart",
    date: "2025-10-01",
    activeUsers: 910,
    dormantUsers: 205,
    redemptions: 300,
    scans: 980,
    roi: 2.1,
  },
  {
    merchant: "BurgerHub",
    date: "2025-09-01",
    activeUsers: 640,
    dormantUsers: 180,
    redemptions: 200,
    scans: 700,
    roi: 1.6,
  },
  {
    merchant: "BurgerHub",
    date: "2025-10-01",
    activeUsers: 700,
    dormantUsers: 170,
    redemptions: 230,
    scans: 760,
    roi: 1.7,
  },
]

export default function AdminAnalystPage() {
  const [merchant, setMerchant] = useState<string>("all")
  const [from, setFrom] = useState<string>("2025-09-01")
  const [to, setTo] = useState<string>("2025-10-31")

  const filtered = useMemo(() => {
    return dataset.filter((r) => {
      if (merchant !== "all" && r.merchant !== merchant) return false
      return r.date >= from && r.date <= to
    })
  }, [merchant, from, to])

  const byDate = useMemo(() => {
    const map = new Map<string, { active: number; dormant: number; redemptionRatio: number }>()
    filtered.forEach((r) => {
      const prev = map.get(r.date) || { active: 0, dormant: 0, redemptionRatio: 0 }
      const redemptionRatio = r.scans ? r.redemptions / r.scans : 0
      map.set(r.date, {
        active: prev.active + r.activeUsers,
        dormant: prev.dormant + r.dormantUsers,
        redemptionRatio: prev.redemptionRatio + redemptionRatio,
      })
    })
    return Array.from(map.entries()).map(([date, v]) => ({
      date,
      active: v.active,
      dormant: v.dormant,
      redemptionRatio: Number(v.redemptionRatio.toFixed(2)),
    }))
  }, [filtered])

  function exportCSV() {
    const headers = ["merchant", "date", "activeUsers", "dormantUsers", "redemptions", "scans", "roi"]
    const rows = filtered.map((r) => [r.merchant, r.date, r.activeUsers, r.dormantUsers, r.redemptions, r.scans, r.roi])
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n")
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "analytics-export.csv"
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <main className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-pretty">Data Analyst</h1>
        <p className="text-sm text-muted-foreground">
          Analyze user behavior, redemption ratios, ROI, and export datasets.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
          <CardDescription>Refine analytics by merchant and date range.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <Label>Merchant</Label>
            <Select value={merchant} onValueChange={setMerchant}>
              <SelectTrigger>
                <SelectValue placeholder="Merchant" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="CoffeeClub">CoffeeClub</SelectItem>
                <SelectItem value="UrbanMart">UrbanMart</SelectItem>
                <SelectItem value="BurgerHub">BurgerHub</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>From</Label>
            <Input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>To</Label>
            <Input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
          </div>
          <div className="flex items-end">
            <Button className="w-full" onClick={exportCSV}>
              Export CSV
            </Button>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="users" className="space-y-4">
        <TabsList>
          <TabsTrigger value="users">Active vs Dormant</TabsTrigger>
          <TabsTrigger value="redemption">Redemption Ratio</TabsTrigger>
        </TabsList>

        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle>Active vs Dormant Users</CardTitle>
              <CardDescription>Aggregated by date</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  active: { label: "Active Users", color: "hsl(var(--chart-1))" },
                  dormant: { label: "Dormant Users", color: "hsl(var(--chart-2))" },
                }}
                className="h-[320px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={byDate}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Legend />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="active" fill="hsl(var(--chart-1))" name="Active Users" />
                    <Bar dataKey="dormant" fill="hsl(var(--chart-2))" name="Dormant Users" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="redemption">
          <Card>
            <CardHeader>
              <CardTitle>Redemption Ratio</CardTitle>
              <CardDescription>Redemptions / Scans</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{ redemptionRatio: { label: "Redemption Ratio", color: "hsl(var(--chart-3))" } }}
                className="h-[320px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={byDate}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Legend />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line
                      type="monotone"
                      dataKey="redemptionRatio"
                      stroke="hsl(var(--color-redemptionRatio)"
                      name="Redemption Ratio"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </main>
  )
}
