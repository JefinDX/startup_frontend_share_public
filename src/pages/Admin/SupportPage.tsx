"use client"

import { useMemo, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useToast } from "@/hooks/ui/use-toast"

type Ticket = {
  id: string
  createdAt: string
  type: "points" | "receipt" | "account"
  priority: "low" | "medium" | "high"
  status: "open" | "in_review" | "resolved" | "escalated"
  userEmail: string
  merchant: string
  subject: string
  details: string
}

const initialTickets: Ticket[] = [
  {
    id: "T-1001",
    createdAt: "2025-10-01",
    type: "points",
    priority: "high",
    status: "open",
    userEmail: "jane@example.com",
    merchant: "CoffeeClub",
    subject: "Points not credited",
    details: "Receipt scanned on 2025-09-30, no points added.",
  },
  {
    id: "T-1002",
    createdAt: "2025-10-02",
    type: "receipt",
    priority: "medium",
    status: "in_review",
    userEmail: "mike@example.com",
    merchant: "BurgerHub",
    subject: "Receipt rejected wrongly",
    details: "OCR misread total. Please verify.",
  },
  {
    id: "T-1003",
    createdAt: "2025-10-03",
    type: "account",
    priority: "low",
    status: "open",
    userEmail: "sara@example.com",
    merchant: "UrbanMart",
    subject: "Email change request",
    details: "Wants to update login email.",
  },
]

function PriorityBadge({ p }: { p: Ticket["priority"] }) {
  const color = p === "high" ? "destructive" : p === "medium" ? "secondary" : "outline"
  return <Badge variant={color as any}>{p}</Badge>
}

function StatusBadge({ s }: { s: Ticket["status"] }) {
  const map: Record<Ticket["status"], string> = {
    open: "default",
    in_review: "secondary",
    resolved: "outline",
    escalated: "destructive",
  }
  return <Badge variant={map[s] as any}>{s.replace("_", " ")}</Badge>
}

export default function AdminSupportPage() {
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets)
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState<"all" | Ticket["type"]>("all")
  const { toast } = useToast()

  const filtered = useMemo(() => {
    return tickets.filter((t) => {
      const matchesSearch =
        !search ||
        t.userEmail.toLowerCase().includes(search.toLowerCase()) ||
        t.merchant.toLowerCase().includes(search.toLowerCase()) ||
        t.subject.toLowerCase().includes(search.toLowerCase()) ||
        t.id.toLowerCase().includes(search.toLowerCase())
      const matchesType = typeFilter === "all" || t.type === typeFilter
      return matchesSearch && matchesType
    })
  }, [tickets, search, typeFilter])

  function updateStatus(id: string, status: Ticket["status"]) {
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)))
  }

  function handleResolve(id: string) {
    updateStatus(id, "resolved")
    toast({ title: "Ticket resolved", description: `Marked ${id} as resolved` })
  }

  function handleEscalate(id: string) {
    updateStatus(id, "escalated")
    toast({ title: "Ticket escalated", description: `Escalated ${id} to L2` })
  }

  function handleMoveToReview(id: string) {
    updateStatus(id, "in_review")
    toast({ title: "Moved to review", description: `Ticket ${id} is now in review` })
  }

  function handleNotify(email: string, message: string) {
    // Simulate sending notification
    console.log("[v0] notify ->", { email, message })
    toast({ title: "Notification sent", description: `To ${email}` })
  }

  function handleAdjustPoints(email: string, merchant: string, points: number) {
    console.log("[v0] adjust points ->", { email, merchant, points })
    toast({ title: "Points adjustment queued", description: `${points} points for ${email}` })
  }

  return (
    <main className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-pretty">Support Executive</h1>
        <p className="text-sm text-muted-foreground">
          Handle tickets, profiles, point adjustments, and communications.
        </p>
      </div>

      <Tabs defaultValue="tickets" className="space-y-6">
        <TabsList>
          <TabsTrigger value="tickets">Tickets</TabsTrigger>
          <TabsTrigger value="profiles">Profiles</TabsTrigger>
        </TabsList>

        <TabsContent value="tickets" className="space-y-4">
          <Card>
            <CardHeader className="gap-2">
              <CardTitle>Ticket Queue</CardTitle>
              <CardDescription>Filter by type and search across users, merchants, and subjects.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col md:flex-row gap-3">
                <div className="flex-1">
                  <Label htmlFor="search">Search</Label>
                  <Input
                    id="search"
                    placeholder="Search by email, merchant, subject, or ID"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <div className="w-full md:w-60">
                  <Label>Type</Label>
                  <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v as any)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="points">Points</SelectItem>
                      <SelectItem value="receipt">Receipt</SelectItem>
                      <SelectItem value="account">Account</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Merchant</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((t) => (
                      <TableRow key={t.id}>
                        <TableCell className="font-mono text-xs">{t.id}</TableCell>
                        <TableCell>{t.createdAt}</TableCell>
                        <TableCell className="capitalize">{t.type}</TableCell>
                        <TableCell>
                          <PriorityBadge p={t.priority} />
                        </TableCell>
                        <TableCell>
                          <StatusBadge s={t.status} />
                        </TableCell>
                        <TableCell>{t.userEmail}</TableCell>
                        <TableCell>{t.merchant}</TableCell>
                        <TableCell className="max-w-64 truncate">{t.subject}</TableCell>
                        <TableCell className="text-right space-x-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm">
                                View
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>Ticket {t.id}</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="text-sm text-muted-foreground">{t.details}</div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  <div className="space-y-2">
                                    <Label>User Email</Label>
                                    <Input defaultValue={t.userEmail} readOnly />
                                  </div>
                                  <div className="space-y-2">
                                    <Label>Merchant</Label>
                                    <Input defaultValue={t.merchant} readOnly />
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <Label>Send Notification</Label>
                                  <div className="flex gap-2">
                                    <Input placeholder="Message to user..." id={`msg-${t.id}`} />
                                    <Button
                                      onClick={() => {
                                        const el = document.getElementById(`msg-${t.id}`) as HTMLInputElement | null
                                        handleNotify(t.userEmail, el?.value || "")
                                      }}
                                    >
                                      Send
                                    </Button>
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <Label>Manual Points Adjustment (after approval)</Label>
                                  <div className="flex gap-2">
                                    <Input
                                      placeholder="Points (e.g., 50)"
                                      type="number"
                                      min={-10000}
                                      max={10000}
                                      id={`points-${t.id}`}
                                    />
                                    <Button
                                      variant="secondary"
                                      onClick={() => {
                                        const el = document.getElementById(`points-${t.id}`) as HTMLInputElement | null
                                        handleAdjustPoints(t.userEmail, t.merchant, Number(el?.value || 0))
                                      }}
                                    >
                                      Queue Adjustment
                                    </Button>
                                  </div>
                                </div>
                              </div>
                              <DialogFooter className="justify-between">
                                <div className="space-x-2">
                                  <Button variant="outline" onClick={() => handleMoveToReview(t.id)}>
                                    Move to Review
                                  </Button>
                                  <Button variant="destructive" onClick={() => handleEscalate(t.id)}>
                                    Escalate
                                  </Button>
                                </div>
                                <Button onClick={() => handleResolve(t.id)}>Mark Resolved</Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="profiles">
          <Card>
            <CardHeader>
              <CardTitle>Profiles</CardTitle>
              <CardDescription>
                Lookup customer or merchant profile to view receipts, transactions, and history.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="col-span-2">
                  <Label htmlFor="profile-email">Email</Label>
                  <Input id="profile-email" placeholder="user@domain.com" />
                </div>
                <div className="flex items-end">
                  <Button className="w-full">Search</Button>
                </div>
              </div>
              <div className="text-sm text-muted-foreground">
                Profile details, receipts, transactions, and points history will appear here (mock UI).
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </main>
  )
}
