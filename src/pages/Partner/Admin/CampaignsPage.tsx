"use client"

// import useSWR from "swr"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import data from "@/data/partner/campaigns"
// const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function CampaignsPage() {
  // const { data } = useSWR("/api/campaigns", fetcher)
  const rows = data?.campaigns ?? []

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-balance">Campaigns & Promotions</h1>
      <Card>
        <CardHeader>
          <CardTitle>Active & Past Campaigns</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Segment</TableHead>
                  <TableHead className="text-right">Reach</TableHead>
                  <TableHead className="text-right">Redemptions</TableHead>
                  <TableHead className="text-right">ROI</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((c: any) => (
                  <TableRow key={c.id}>
                    <TableCell>{c.title}</TableCell>
                    <TableCell className="text-muted-foreground">{c.segment}</TableCell>
                    <TableCell className="text-right">{c.reach}</TableCell>
                    <TableCell className="text-right">{c.redemptions}</TableCell>
                    <TableCell className="text-right">{c.roi}%</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button size="sm" onClick={() => alert("Send notification (demo)")}>
                          Send SMS/Push
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => alert("View performance (demo)")}>
                          View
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
