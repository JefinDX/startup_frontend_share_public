"use client"

// import useSWR from "swr"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import data from "@/data/partner/customersData"
// const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function CustomersPage() {
  const [q, setQ] = useState("")
  // const { data, mutate } = useSWR(`/api/customers?q=${encodeURIComponent(q)}`, fetcher)

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-balance">Customers</h1>
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Search & Actions</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 md:flex-row md:items-center">
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name, mobile, email"
            className="md:max-w-sm"
            aria-label="Search customers"
          />
          <div className="flex gap-2">
            {/* <Button variant="secondary" onClick={() => mutate()}> */}
            <Button variant="secondary">
              Refresh
            </Button>
            <Button onClick={() => alert("CSV upload not wired in demo")}>Import CSV</Button>
            <Button variant="outline" onClick={() => alert("CSV export not wired in demo")}>
              Export CSV
            </Button>
            <Button onClick={() => alert("Add customer form not wired in demo")}>Add Customer</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Mobile</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Tier</TableHead>
                  <TableHead className="text-right">Points</TableHead>
                  <TableHead className="text-right">Last Visit</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(data?.customers ?? []).map((c: any) => (
                  <TableRow key={c.id}>
                    <TableCell>{c.name}</TableCell>
                    <TableCell className="text-muted-foreground">{c.mobile}</TableCell>
                    <TableCell className="text-muted-foreground">{c.email}</TableCell>
                    <TableCell>{c.tier}</TableCell>
                    <TableCell className="text-right">{c.points}</TableCell>
                    <TableCell className="text-right">{c.lastVisit}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="secondary" onClick={() => alert("Redeem/adjust demo")}>
                          Adjust Points
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => alert("Edit demo")}>
                          Edit
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => alert("Deactivate demo")}>
                          Deactivate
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
