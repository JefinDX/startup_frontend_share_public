"use client"

// import useSWR from "swr"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import data from "@/data/partner/branches"
// const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function BranchesPage() {
  // const { data, mutate } = useSWR("/api/branches", fetcher)
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState<any>({ name: "", city: "", code: "", unifiedWallet: true })

  const save = async () => {
    await fetch("/api/branches", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "upsert", data: form }),
    })
    setOpen(false)
    setForm({ name: "", city: "", code: "", unifiedWallet: true })
    // await mutate()
  }

  const assignRole = async (branchId: string, staffId: string, role: string) => {
    await fetch("/api/branches", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "assign-role", branchId, staffId, role }),
    })
    // await mutate()
  }

  return (
    <div className="space-y-6">
      <h1 className="text-balance text-2xl font-semibold">Store / Branch Management</h1>

      <Card>
        <CardHeader className="flex items-center justify-between">
          <CardTitle>Branches</CardTitle>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>Add Branch</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add / Edit Branch</DialogTitle>
              </DialogHeader>
              <div className="grid gap-3">
                <div>
                  <Label>Name</Label>
                  <Input value={form.name} onChange={(e) => setForm((f: any) => ({ ...f, name: e.target.value }))} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>City</Label>
                    <Input value={form.city} onChange={(e) => setForm((f: any) => ({ ...f, city: e.target.value }))} />
                  </div>
                  <div>
                    <Label>Code</Label>
                    <Input value={form.code} onChange={(e) => setForm((f: any) => ({ ...f, code: e.target.value }))} />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Switch
                    checked={form.unifiedWallet}
                    onCheckedChange={(v) => setForm((f: any) => ({ ...f, unifiedWallet: v }))}
                  />
                  <span className="text-sm text-muted-foreground">Unified customer wallet (cross-branch)</span>
                </div>
              </div>
              <DialogFooter>
                <Button onClick={save}>Save</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Branch</TableHead>
                  <TableHead>City</TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead className="text-right">Revenue</TableHead>
                  <TableHead className="text-right">Active Members</TableHead>
                  <TableHead className="text-right">Assign Staff</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(data?.branches ?? []).map((b: any) => (
                  <TableRow key={b.id}>
                    <TableCell>{b.name}</TableCell>
                    <TableCell>{b.city}</TableCell>
                    <TableCell>{b.code}</TableCell>
                    <TableCell className="text-right">₹{b.revenue.toLocaleString()}</TableCell>
                    <TableCell className="text-right">{b.activeMembers}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Select onValueChange={(v) => assignRole(b.id, "s1", v)}>
                          <SelectTrigger className="w-[140px]">
                            <SelectValue placeholder="Owner/Manager/Cashier" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Owner">Owner</SelectItem>
                            <SelectItem value="Manager">Manager</SelectItem>
                            <SelectItem value="Cashier">Cashier</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button variant="secondary" size="sm">
                          Assign
                        </Button>
                      </div>
                    </TableCell>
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
