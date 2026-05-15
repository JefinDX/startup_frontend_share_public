"use client"

// import useSWR from "swr"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import data from "@/data/partner/commuicationMessages"

// const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function CommunicationsPage() {
  // const { data, mutate } = useSWR("/api/messages", fetcher)
  const templates = data?.templates ?? []
  const deliveries = data?.deliveries ?? []
  const [form, setForm] = useState<any>({ channel: "SMS", templateId: "", message: "", scheduleAt: "" })

  const send = async () => {
    await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "send", data: form }),
    })
    setForm({ channel: "SMS", templateId: "", message: "", scheduleAt: "" })
    // await mutate()
  }

  const applyTemplate = (id: string) => {
    const t = templates.find((x: any) => x.id === id)
    setForm((f: any) => ({ ...f, templateId: id, message: t ? t.body : f.message }))
  }

  return (
    <div className="space-y-6">
      <h1 className="text-balance text-2xl font-semibold">Communication & Engagement</h1>

      <Card>
        <CardHeader>
          <CardTitle>Send Message</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <div>
              <Label>Channel</Label>
              <Select defaultValue={form.channel} onValueChange={(v) => setForm((f: any) => ({ ...f, channel: v }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="SMS">SMS</SelectItem>
                  <SelectItem value="WhatsApp">WhatsApp</SelectItem>
                  <SelectItem value="Push">Push</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Template</Label>
              <Select value={form.templateId} onValueChange={(v) => applyTemplate(v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose template" />
                </SelectTrigger>
                <SelectContent>
                  {templates.map((t: any) => (
                    <SelectItem key={t.id} value={t.id}>
                      {t.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Schedule (optional)</Label>
              <Input
                type="datetime-local"
                value={form.scheduleAt}
                onChange={(e) => setForm((f: any) => ({ ...f, scheduleAt: e.target.value }))}
              />
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <Label>Message</Label>
              <Textarea
                rows={9}
                value={form.message}
                onChange={(e) => setForm((f: any) => ({ ...f, message: e.target.value }))}
              />
            </div>
            <div className="flex justify-end">
              <Button onClick={send}>Send / Schedule</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex items-center justify-between">
          <CardTitle>Delivery & Open Rates</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Time</TableHead>
                  <TableHead>Channel</TableHead>
                  <TableHead>Template</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Opens</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {deliveries.map((d: any, i: number) => (
                  <TableRow key={i}>
                    <TableCell>{d.time}</TableCell>
                    <TableCell>{d.channel}</TableCell>
                    <TableCell>{d.templateTitle}</TableCell>
                    <TableCell>{d.status}</TableCell>
                    <TableCell className="text-right">{d.opens}</TableCell>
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
