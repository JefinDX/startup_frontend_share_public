"use client"

// import useSWR from "swr"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import data from "@/data/partner/insights"
// const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function InsightsPage() {
//   const { data, isLoading } = useSWR("/api/insights", fetcher)
//   if (isLoading) return <div className="p-6 text-sm text-muted-foreground">Loading insights…</div>

  const { repeatCustomers, reengage, recommendations, reminders } = data

  return (
    <main className="p-6 space-y-6">
      <header className="space-y-1">
        <h1 className="text-xl font-semibold text-foreground">AI / Insights</h1>
        <p className="text-sm text-muted-foreground">
          Predictive signals and smart suggestions. Some items may require a premium plan.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Likely repeat customers</CardTitle>
            <CardDescription>Customers predicted to purchase again soon.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Last purchase</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {repeatCustomers.map((c: any) => (
                  <TableRow key={c.id}>
                    <TableCell>{c.name}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{Math.round(c.score * 100)}%</Badge>
                    </TableCell>
                    <TableCell>{new Date(c.lastPurchase).toLocaleDateString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Customers to re-engage</CardTitle>
            <CardDescription>Consider sending them an offer.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="text-sm space-y-2">
              {reengage.map((c: any) => (
                <li key={c.id} className="flex items-center justify-between">
                  <span>{c.name}</span>
                  <span className="text-muted-foreground">{c.daysInactive} days inactive</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Personalized offer recommendations</CardTitle>
          <CardDescription>Suggested incentives per segment.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Segment</TableHead>
                <TableHead>Offer</TableHead>
                <TableHead>Rationale</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recommendations.map((r: any) => (
                <TableRow key={r.segment}>
                  <TableCell>{r.segment}</TableCell>
                  <TableCell>{r.offer}</TableCell>
                  <TableCell className="text-muted-foreground">{r.reason}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Smart reminders</CardTitle>
          <CardDescription>Automated alerts surfaced by activity gaps.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <ul className="list-disc pl-5 text-sm">
            {reminders.map((m: any, i: number) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </main>
  )
}
