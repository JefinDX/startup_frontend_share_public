"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const FLAGS = [
  { id: "f_01", user: "Rohit Patel", reason: "Duplicate receipts", receipts: 4, status: "open" },
  { id: "f_02", user: "Anonymous-4931", reason: "Unusual volume", receipts: 22, status: "investigating" },
  { id: "f_03", user: "Meera Shah", reason: "Altered image", receipts: 1, status: "open" },
]

export default function AdminFraudPage() {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Fraud Queue</CardTitle>
          <CardDescription>Review suspicious users or receipts and escalate to Admin.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Flag ID</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead className="text-right">Receipts</TableHead>
                <TableHead className="text-right">Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {FLAGS.map((f) => (
                <TableRow key={f.id}>
                  <TableCell className="font-mono">{f.id}</TableCell>
                  <TableCell>{f.user}</TableCell>
                  <TableCell>{f.reason}</TableCell>
                  <TableCell className="text-right">{f.receipts}</TableCell>
                  <TableCell className="text-right">
                    {f.status === "open" ? <Badge variant="destructive">Open</Badge> : <Badge>Investigating</Badge>}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="outline">
                        Escalate
                      </Button>
                      <Button size="sm">Resolve</Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
