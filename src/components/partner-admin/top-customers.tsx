"use client"

// import useSWR from "swr"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import data from "@/data/partner/customersData"
// const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function TopCustomers() {
  // const { data } = useSWR("/api/customers?top=5", fetcher)
  const rows = data?.customers ?? []

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Mobile</TableHead>
            <TableHead className="text-right">Total Spend</TableHead>
            <TableHead className="text-right">Points</TableHead>
            <TableHead className="text-right">Tier</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r: any) => (
            <TableRow key={r.id}>
              <TableCell>{r.name}</TableCell>
              <TableCell className="text-muted-foreground">{r.mobile}</TableCell>
              <TableCell className="text-right">₹{r.totalSpend.toLocaleString()}</TableCell>
              <TableCell className="text-right">{r.points}</TableCell>
              <TableCell className="text-right">{r.tier}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
