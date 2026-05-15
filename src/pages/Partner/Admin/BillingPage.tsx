"use client"

// import useSWR from "swr"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { toast } from "@/hooks/ui/use-toast"
import data from "@/data/partner/billing"
// const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function BillingPage() {
  //   const { data, mutate, isLoading } = useSWR("/api/billing", fetcher)
  const [busy, setBusy] = useState(false)

  //   if (isLoading) return <div className="p-6 text-sm text-muted-foreground">Loading billing…</div>

  const { plan, renewsAt, autoRenew, invoices, history } = data

  async function toggleAutoRenew(next: boolean) {
    setBusy(true)
    await fetch("/api/billing", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ autoRenew: next }),
    })
    // await mutate()
    setBusy(false)
    toast({ title: "Updated", description: "Auto-renew preference saved." })
  }

  async function changePlan(tier: string) {
    setBusy(true)
    await fetch("/api/billing", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: tier }),
    })
    // await mutate()
    setBusy(false)
    toast({ title: "Plan changed", description: `You are now on ${tier}.` })
  }

  function downloadInvoice(id: string) {
    // Stub: download invoice
    const blob = new Blob([`Invoice ${id} (stub)`], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `invoice-${id}.txt`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <main className="p-6 space-y-6">
      <header>
        <h1 className="text-xl font-semibold text-foreground text-pretty">Billing & Subscription</h1>
        <p className="text-sm text-muted-foreground">Manage your plan, invoices, and payments.</p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Current plan</CardTitle>
            <CardDescription>Renews on {new Date(renewsAt).toLocaleDateString()}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-sm">
              <span className="font-medium">Plan: </span>
              {plan}
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => changePlan("Basic")}>
                Basic
              </Button>
              <Button variant="secondary" onClick={() => changePlan("Pro")}>
                Pro
              </Button>
              <Button onClick={() => changePlan("Enterprise")}>Enterprise</Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="autoRenew">Auto-renew</Label>
                <p className="text-xs text-muted-foreground">Automatically renew your subscription.</p>
              </div>
              <Switch id="autoRenew" checked={autoRenew} onCheckedChange={toggleAutoRenew} disabled={busy} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Invoices</CardTitle>
            <CardDescription>Download your receipts.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((inv: any) => (
                  <TableRow key={inv.id}>
                    <TableCell>{new Date(inv.date).toLocaleDateString()}</TableCell>
                    <TableCell>
                      {inv.amount} {inv.currency}
                    </TableCell>
                    <TableCell>{inv.status}</TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="secondary" onClick={() => downloadInvoice(inv.id)}>
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payment history</CardTitle>
          <CardDescription>Recent charges and outcomes.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {history.map((p: any) => (
                <TableRow key={p.id}>
                  <TableCell>{new Date(p.date).toLocaleDateString()}</TableCell>
                  <TableCell>{p.method}</TableCell>
                  <TableCell>
                    {p.amount} {p.currency}
                  </TableCell>
                  <TableCell>{p.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </main>
  )
}
