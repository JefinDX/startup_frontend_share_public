"use client"

// import useSWR from "swr"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import data from "@/data/partner/transactionsData"
// const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function TransactionsPage() {
  // const { data, mutate } = useSWR("/api/transactions", fetcher)
  const rows = data?.transactions ?? []

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-balance">Transactions</h1>
      <Card>
        <CardHeader>
          <CardTitle>Transaction Records</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="text-right">Points Earned</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((t: any) => (
                  <TableRow key={t.id}>
                    <TableCell>{t.date}</TableCell>
                    <TableCell>{t.customer}</TableCell>
                    <TableCell className="text-right">₹{t.amount.toLocaleString()}</TableCell>
                    <TableCell className="text-right">{t.points}</TableCell>
                    <TableCell className="text-right">{t.status}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        {t.status === "Pending" ? (
                          <>
                            <Button size="sm" onClick={() => alert("Approve demo")}>
                              Approve
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => alert("Reject demo")}>
                              Reject
                            </Button>
                          </>
                        ) : (
                          <Button size="sm" variant="destructive" onClick={() => alert("Refund demo")}>
                            Refund
                          </Button>
                        )}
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
