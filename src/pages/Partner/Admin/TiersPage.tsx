"use client"

// import useSWR from "swr"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Switch } from "@/components/ui/switch"
import data from "@/data/partner/tiers"

// const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function TiersPage() {
//   const { data, mutate } = useSWR("/api/tiers", fetcher)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState<any>(null)

  const tiers = data?.tiers ?? []
  const perks = data?.perks ?? {}
  const autoUpgrade = data?.autoUpgrade ?? true

  const handleSave = async () => {
    setSaving(true)
    await fetch("/api/tiers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "update-settings", data: form ?? data }),
    })
    // await mutate()
    setSaving(false)
  }

  const triggerRecalc = async () => {
    setSaving(true)
    await fetch("/api/tiers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "recalculate" }),
    })
    // await mutate()
    setSaving(false)
  }

  const onChange = (path: string, value: any) => {
    setForm((prev: any) => {
      const next = prev ? { ...prev } : { ...data }
      const parts = path.split(".")
      let ref: any = next
      for (let i = 0; i < parts.length - 1; i++) ref = ref[parts[i]]
      ref[parts[parts.length - 1]] = value
      return next
    })
  }

  return (
    <div className="space-y-6">
      <h1 className="text-balance text-2xl font-semibold">Tier & Gamification Controls</h1>

      <Card>
        <CardHeader>
          <CardTitle>Tier Thresholds (₹ or points)</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {tiers.map((t: any, idx: number) => (
            <div key={t.name} className="space-y-2 rounded-md border p-4">
              <div className="text-sm font-medium">{t.name}</div>
              <Label htmlFor={`threshold-${idx}`} className="text-xs text-muted-foreground">
                Threshold
              </Label>
              <Input
                id={`threshold-${idx}`}
                type="number"
                defaultValue={t.threshold}
                onChange={(e) => onChange(`tiers.${idx}.threshold`, Number(e.target.value))}
              />
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs text-muted-foreground">Discount %</Label>
                  <Input
                    type="number"
                    defaultValue={t.discount}
                    onChange={(e) => onChange(`tiers.${idx}.discount`, Number(e.target.value))}
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Bonus Rate</Label>
                  <Input
                    type="number"
                    defaultValue={t.bonusRate}
                    onChange={(e) => onChange(`tiers.${idx}.bonusRate`, Number(e.target.value))}
                  />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Controls</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Switch defaultChecked={autoUpgrade} onCheckedChange={(v) => onChange("autoUpgrade", v)} />
            <span className="text-sm text-muted-foreground">Automated upgrades/downgrades</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" onClick={triggerRecalc} disabled={saving}>
              Recalculate Tiers
            </Button>
            <Button onClick={handleSave} disabled={saving}>
              {saving ? "Saving..." : "Save Settings"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Current Customer Tier Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tier</TableHead>
                  <TableHead>Customers</TableHead>
                  <TableHead className="text-right">Percent</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(data?.distribution ?? []).map((row: any) => (
                  <TableRow key={row.name}>
                    <TableCell>{row.name}</TableCell>
                    <TableCell>{row.count}</TableCell>
                    <TableCell className="text-right">{row.percent}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
