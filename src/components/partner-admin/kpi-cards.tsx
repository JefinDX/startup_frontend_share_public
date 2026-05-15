"use client"

// import useSWR from "swr"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import data from "@/data/partner/dashboardData"

// const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function KPICards() {
  // const { data } = useSWR("/api/dashboard", fetcher)

  const stats = [
    { label: "Customers Enrolled", value: data?.totals?.customers ?? 0 },
    { label: "Points Issued", value: data?.totals?.pointsIssued ?? 0 },
    { label: "Points Redeemed", value: data?.totals?.pointsRedeemed ?? 0 },
    { label: "Repeat Customer Rate", value: `${data?.totals?.repeatRate ?? 0}%` },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((s) => (
        <Card key={s.label}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{s.label}</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">{s.value}</CardContent>
        </Card>
      ))}
    </div>
  )
}
