"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function StatsCards({
  stats,
}: {
  stats: { label: string; value: string; trend?: string }[]
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((s) => (
        <Card key={s.label}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">{s.label}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{s.value}</div>
            {s.trend && <div className="text-xs text-muted-foreground">{s.trend}</div>}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
