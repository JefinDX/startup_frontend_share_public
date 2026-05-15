"use client"

// import useSWR from "swr"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import data from "@/data/partner/staffRoles"
// const fetcher = (u: string) => fetch(u).then((r) => r.json())

export default function StaffPage() {
  // const { data, mutate } = useSWR("/api/staff", fetcher)
  const staff = data?.staff ?? []
  const logs = data?.logs ?? []

  const changeRole = async (id: string, role: string) => {
    await fetch("/api/staff", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "update-role", id, role }),
    })
    // await mutate()
  }

  return (
    <div className="space-y-6">
      <h1 className="text-balance text-2xl font-semibold">Staff Access & Roles</h1>

      <Card>
        <CardHeader>
          <CardTitle>Team</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Branch</TableHead>
                  <TableHead className="text-right">Role</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {staff.map((s: any) => (
                  <TableRow key={s.id}>
                    <TableCell>{s.name}</TableCell>
                    <TableCell className="text-muted-foreground">{s.email}</TableCell>
                    <TableCell>{s.branch}</TableCell>
                    <TableCell className="text-right">
                      <Select defaultValue={s.role} onValueChange={(v) => changeRole(s.id, v)}>
                        <SelectTrigger className="w-[140px] ml-auto">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Owner">Owner</SelectItem>
                          <SelectItem value="Manager">Manager</SelectItem>
                          <SelectItem value="Cashier">Cashier</SelectItem>
                          <SelectItem value="Viewer">Viewer</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Activity Logs</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            {logs.map((l: any, i: number) => (
              <li key={i} className="flex items-center justify-between">
                <span className="text-muted-foreground">{l.time}</span>
                <span>{l.actor}</span>
                <span className="text-right">{l.action}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
