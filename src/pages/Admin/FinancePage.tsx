"use client"

import { useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Legend } from "recharts"

type Subscription = {
  id: string
  merchant: string
  plan: "Starter" | "Growth" | "Scale"
  status: "active" | "trialing" | "past_due" | "canceled"
  mrr: number
  since: string
}
type Invoice = {
  id: string
  merchant: string
  amount: number
  currency: "USD"
  status: "paid" | "open" | "uncollectible" | "void"
  date: string
}

const subscriptions: Subscription[] = [
  { id: "sub_001", merchant: "CoffeeClub", plan: "Growth", status: "active", mrr: 99, since: "2025-05-10" },
  { id: "sub_002", merchant: "BurgerHub", plan: "Starter", status: "past_due", mrr: 29, since: "2025-03-21" },
  { id: "sub_003", merchant: "UrbanMart", plan: "Scale", status: "active", mrr: 299, since: "2025-02-01" },
]

const invoices: Invoice[] = [
  { id: "inv_1001", merchant: "CoffeeClub", amount: 9900, currency: "USD", status: "paid", date: "2025-09-01" },
  { id: "inv_1002", merchant: "BurgerHub", amount: 2900, currency: "USD", status: "open", date: "2025-09-01" },
  { id: "inv_1003", merchant: "UrbanMart", amount: 29900, currency: "USD", status: "paid", date: "2025-09-01" },
]

const revenueSeries = [
  { month: "Apr", revenue: 3200 },
  { month: "May", revenue: 4600 },
  { month: "Jun", revenue: 5400 },
  { month: "Jul", revenue: 6100 },
  { month: "Aug", revenue: 7200 },
  { month: "Sep", revenue: 8900 },
]

function Kpi({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardDescription>{label}</CardDescription>
        <CardTitle className="text-2xl">{value}</CardTitle>
      </CardHeader>
      {hint ? <CardContent className="pt-0 text-sm text-muted-foreground">{hint}</CardContent> : null}
    </Card>
  )
}

export default function AdminFinancePage() {
  const totals = useMemo(() => {
    const mrr = subscriptions.filter((s) => s.status === "active").reduce((sum, s) => sum + s.mrr, 0)
    const failed = subscriptions.filter((s) => s.status === "past_due").length
    const paidInvoices = invoices.filter((i) => i.status === "paid").reduce((sum, i) => sum + i.amount, 0) / 100
    return { mrr, failed, paidInvoices }
  }, [])

  return (
    <main className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-pretty">Finance & Billing</h1>
        <p className="text-sm text-muted-foreground">
          Manage subscriptions, invoices, refunds, credit notes, and view revenue.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Kpi
          label="Active MRR"
          value={`$${totals.mrr.toFixed(0)}`}
          hint="Monthly Recurring Revenue from active subscriptions"
        />
        <Kpi label="Failed/Past Due" value={`${totals.failed}`} hint="Subscriptions needing attention" />
        <Kpi
          label="Paid Last Cycle"
          value={`$${totals.paidInvoices.toFixed(2)}`}
          hint="Sum of paid invoices last cycle"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Revenue Trend</CardTitle>
          <CardDescription>Monthly revenue (mock data)</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              revenue: { label: "Revenue", color: "hsl(var(--chart-1))" },
            }}
            className="h-[280px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueSeries}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Legend />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="revenue" stroke="hsl(var(--chart-1))" name="Revenue" />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <Tabs defaultValue="subscriptions" className="space-y-4">
        <TabsList>
          <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="payouts">Payouts</TabsTrigger>
        </TabsList>

        <TabsContent value="subscriptions">
          <Card>
            <CardHeader>
              <CardTitle>Merchant Subscriptions</CardTitle>
              <CardDescription>View plan, status, MRR, and start date.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Merchant</TableHead>
                      <TableHead>Plan</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">MRR</TableHead>
                      <TableHead>Since</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {subscriptions.map((s) => (
                      <TableRow key={s.id}>
                        <TableCell className="font-mono text-xs">{s.id}</TableCell>
                        <TableCell>{s.merchant}</TableCell>
                        <TableCell>{s.plan}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              s.status === "active"
                                ? "default"
                                : s.status === "trialing"
                                  ? "secondary"
                                  : s.status === "past_due"
                                    ? "destructive"
                                    : "outline"
                            }
                          >
                            {s.status.replace("_", " ")}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">${s.mrr}</TableCell>
                        <TableCell>{s.since}</TableCell>
                        <TableCell className="text-right space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => console.log("[v0] verify payment ->", s.id)}
                          >
                            Verify
                          </Button>
                          <Button size="sm" onClick={() => console.log("[v0] manage subscription ->", s.id)}>
                            Manage
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="invoices">
          <Card>
            <CardHeader>
              <CardTitle>Invoices</CardTitle>
              <CardDescription>Review payment history, refunds, credit notes.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Merchant</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {invoices.map((i) => (
                      <TableRow key={i.id}>
                        <TableCell className="font-mono text-xs">{i.id}</TableCell>
                        <TableCell>{i.merchant}</TableCell>
                        <TableCell>{i.date}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              i.status === "paid"
                                ? "default"
                                : i.status === "open"
                                  ? "secondary"
                                  : i.status === "uncollectible"
                                    ? "destructive"
                                    : "outline"
                            }
                          >
                            {i.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">${(i.amount / 100).toFixed(2)}</TableCell>
                        <TableCell className="text-right space-x-2">
                          <Button size="sm" variant="outline" onClick={() => console.log("[v0] refund ->", i.id)}>
                            Refund
                          </Button>
                          <Button size="sm" onClick={() => console.log("[v0] credit note ->", i.id)}>
                            Credit Note
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payouts">
          <Card>
            <CardHeader>
              <CardTitle>Payout Settlements</CardTitle>
              <CardDescription>Track merchant reward fund settlements.</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Mock UI for settlements. Integrate with your payouts infra when ready.
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </main>
  )
}
