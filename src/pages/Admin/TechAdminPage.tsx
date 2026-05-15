"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/ui/use-toast"

type Log = { id: string; ts: string; level: "info" | "warn" | "error"; route: string; message: string }
const logs: Log[] = [
  { id: "l1", ts: "2025-10-06T12:10:00Z", level: "info", route: "POST /api/receipt", message: "OCR processed 1.23s" },
  {
    id: "l2",
    ts: "2025-10-06T12:12:10Z",
    level: "warn",
    route: "POST /api/receipt",
    message: "Retry on provider timeout",
  },
  { id: "l3", ts: "2025-10-06T12:20:48Z", level: "error", route: "GET /api/points", message: "DB connection retry" },
]

const usage = [
  { label: "OCR Calls (24h)", value: 1820 },
  { label: "AI Model Tokens (24h)", value: 1_240_000 },
  { label: "API Requests (24h)", value: 34_200 },
]

function LevelBadge({ lvl }: { lvl: Log["level"] }) {
  const variant = lvl === "error" ? "destructive" : lvl === "warn" ? "secondary" : "outline"
  return <Badge variant={variant}>{lvl}</Badge>
}

export default function AdminTechAdminPage() {
  const [apiKey, setApiKey] = useState<string>("sk_live_xxx_demo")
  const { toast } = useToast()

  function resetKey() {
    const next = "sk_live_" + Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10)
    setApiKey(next)
    toast({ title: "API key reset", description: "Share securely with the merchant owner." })
  }

  const uptime = useMemo(() => ({ status: "Operational", lastIncident: "2025-09-10" }), [])

  return (
    <main className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-pretty">Tech Admin</h1>
        <p className="text-sm text-muted-foreground">
          View API logs, errors, request counts, uptime, and manage API keys.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {usage.map((u) => (
          <Card key={u.label}>
            <CardHeader className="pb-2">
              <CardDescription>{u.label}</CardDescription>
              <CardTitle className="text-2xl">{u.value.toLocaleString()}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Uptime</CardTitle>
          <CardDescription>Current platform status</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="text-sm">
              Status: <Badge>{uptime.status}</Badge>
            </div>
            <div className="text-sm text-muted-foreground">Last incident: {uptime.lastIncident}</div>
          </div>
          <Button variant="outline" onClick={() => console.log("[v0] check status")}>
            Refresh
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Merchant API Key</CardTitle>
          <CardDescription>Reset keys when compromised or upon rotation policy.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="md:col-span-2 space-y-2">
            <Label htmlFor="apiKey">API Key</Label>
            <Input id="apiKey" value={apiKey} onChange={(e) => setApiKey(e.target.value)} />
          </div>
          <div className="flex items-end">
            <Button className="w-full" onClick={resetKey}>
              Reset Key
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent API Logs</CardTitle>
          <CardDescription>Stream of application events (mock)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Time</TableHead>
                  <TableHead>Level</TableHead>
                  <TableHead>Route</TableHead>
                  <TableHead>Message</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs.map((l) => (
                  <TableRow key={l.id}>
                    <TableCell className="font-mono text-xs">{l.ts}</TableCell>
                    <TableCell>
                      <LevelBadge lvl={l.level} />
                    </TableCell>
                    <TableCell>{l.route}</TableCell>
                    <TableCell className="max-w-[420px] truncate">{l.message}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
