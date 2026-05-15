"use client"

// import useSWR from "swr"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/hooks/ui/use-toast"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import data from "@/data/partner/addons"
// const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function AddOnsPage() {
  //   const { data, mutate, isLoading } = useSWR("/api/addons", fetcher)
  const [busy, setBusy] = useState(false)

  //   if (isLoading) return <div className="p-6 text-sm text-muted-foreground">Loading add-ons…</div>

  const { inventorySync, referralDashboard, partnerStore, apiKeys } = data

  async function toggle(key: string, value: boolean) {
    setBusy(true)
    await fetch("/api/addons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [key]: value }),
    })
    // await mutate()
    setBusy(false)
    toast({ title: "Updated", description: "Add-on preference changed." })
  }

  async function generateKey(label: string) {
    setBusy(true)
    await fetch("/api/addons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "generateKey", label }),
    })
    // await mutate()
    setBusy(false)
    toast({ title: "API key generated", description: "Copy and store it securely." })
  }

  return (
    <main className="p-6 space-y-6">
      <header>
        <h1 className="text-xl font-semibold text-foreground">Add-ons</h1>
        <p className="text-sm text-muted-foreground">Enable integrations and manage API keys.</p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Integrations</CardTitle>
            <CardDescription>Connect to POS/ERP and partner services.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="inventorySync">Inventory sync with POS</Label>
                <p className="text-xs text-muted-foreground">Sync product inventory with your POS.</p>
              </div>
              <Switch
                id="inventorySync"
                checked={inventorySync}
                onCheckedChange={(v) => toggle("inventorySync", v)}
                disabled={busy}
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="referralDashboard">Referral dashboard</Label>
                <p className="text-xs text-muted-foreground">Track referred customers and rewards.</p>
              </div>
              <Switch
                id="referralDashboard"
                checked={referralDashboard}
                onCheckedChange={(v) => toggle("referralDashboard", v)}
                disabled={busy}
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="partnerStore">Partner rewards store</Label>
                <p className="text-xs text-muted-foreground">Redeem points for vouchers and OTT.</p>
              </div>
              <Switch
                id="partnerStore"
                checked={partnerStore}
                onCheckedChange={(v) => toggle("partnerStore", v)}
                disabled={busy}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>API keys</CardTitle>
            <CardDescription>Use these keys to integrate with ERP/POS.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form
              className="flex gap-2"
              onSubmit={async (e) => {
                e.preventDefault()
                const fd = new FormData(e.currentTarget as HTMLFormElement)
                const label = String(fd.get("label") || "")
                if (!label) return
                await generateKey(label)
                  ; (e.currentTarget as HTMLFormElement).reset()
              }}
            >
              <Input name="label" placeholder="Label (e.g., POS Bridge)" />
              <Button type="submit" disabled={busy}>
                Generate key
              </Button>
            </form>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Label</TableHead>
                  <TableHead>Key</TableHead>
                  <TableHead>Created</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {apiKeys.map((k: any) => (
                  <TableRow key={k.id}>
                    <TableCell>{k.label}</TableCell>
                    <TableCell className="font-mono">{k.masked}</TableCell>
                    <TableCell>{new Date(k.createdAt).toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
