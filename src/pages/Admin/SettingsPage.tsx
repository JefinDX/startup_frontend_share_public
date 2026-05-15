"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Global Settings</CardTitle>
          <CardDescription>Configure platform defaults and templates.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="ratio">Points to Currency Ratio (e.g., 1 point = 1 rupee)</Label>
              <Input id="ratio" defaultValue="1:1" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ocr">OCR Provider</Label>
              <Input id="ocr" defaultValue="Provider: VisionX v3.1" />
            </div>
          </div>

          <Separator />

          <div className="flex items-center justify-between rounded-md border p-3">
            <div>
              <div className="font-medium">Enable Fraud Auto-Flagging</div>
              <div className="text-sm text-muted-foreground">
                Use heuristics to flag suspicious activity for review.
              </div>
            </div>
            <Switch defaultChecked />
          </div>

          <Separator />

          <div className="space-y-2">
            <Label htmlFor="email">Email Template: Receipt Approved</Label>
            <Input
              id="email"
              placeholder="Subject: Your receipt was approved!"
              defaultValue="Subject: Receipt Approved ✅"
            />
          </div>

          <div className="flex gap-2">
            <Button>Save Changes</Button>
            <Button variant="outline">Reset</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
