"use client"

import type React from "react"

// import useSWR from "swr"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/hooks/ui/use-toast"
import data from "@/data/partner/settings"

// const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function SettingsPage() {
  //   const { data, mutate, isLoading } = useSWR("/api/settings", fetcher)
  const [saving, setSaving] = useState(false)

  //   if (isLoading) {
  //     return <div className="p-6 text-sm text-muted-foreground">Loading settings…</div>
  //   }

  const settings = data?.settings || {}

  async function onSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    const form = e.target as HTMLFormElement
    const formData = new FormData(form)
    const payload = {
      businessName: formData.get("businessName"),
      contactEmail: formData.get("contactEmail"),
      gstNumber: formData.get("gstNumber"),
      timezone: formData.get("timezone"),
      currency: formData.get("currency"),
      language: formData.get("language"),
      enableReceiptUpload: formData.get("enableReceiptUpload") === "on",
      enableReferral: formData.get("enableReferral") === "on",
    }
    const res = await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
    const json = await res.json()
    // await mutate()
    setSaving(false)
    toast({ title: "Settings saved", description: "Your preferences were updated." })
    return json
  }

  return (
    <main className="p-6 space-y-6">
      <header>
        <h1 className="text-xl font-semibold text-foreground text-pretty">Settings & Configuration</h1>
        <p className="text-sm text-muted-foreground">Manage business info, locale, and features.</p>
      </header>

      <form onSubmit={onSave} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Business details</CardTitle>
            <CardDescription>Logo, contact, and registration info.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="businessName">Business name</Label>
              <Input id="businessName" name="businessName" defaultValue={settings.businessName || ""} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactEmail">Contact email</Label>
              <Input id="contactEmail" type="email" name="contactEmail" defaultValue={settings.contactEmail || ""} />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="gstNumber">GST / Tax ID</Label>
              <Input id="gstNumber" name="gstNumber" defaultValue={settings.gstNumber || ""} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Localization</CardTitle>
            <CardDescription>Set timezone, currency and language.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label>Time zone</Label>
              <Select name="timezone" defaultValue={settings.timezone || "UTC"}>
                <SelectTrigger>
                  <SelectValue placeholder="Select timezone" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="UTC">UTC</SelectItem>
                  <SelectItem value="Asia/Kolkata">Asia/Kolkata</SelectItem>
                  <SelectItem value="America/New_York">America/New_York</SelectItem>
                  <SelectItem value="Europe/London">Europe/London</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Currency</Label>
              <Select name="currency" defaultValue={settings.currency || "USD"}>
                <SelectTrigger>
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD</SelectItem>
                  <SelectItem value="INR">INR</SelectItem>
                  <SelectItem value="EUR">EUR</SelectItem>
                  <SelectItem value="GBP">GBP</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Language</Label>
              <Select name="language" defaultValue={settings.language || "en"}>
                <SelectTrigger>
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="hi">Hindi</SelectItem>
                  <SelectItem value="es">Spanish</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Features</CardTitle>
            <CardDescription>Enable or disable platform features for your account.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="enableReceiptUpload">Receipt upload</Label>
                <p className="text-xs text-muted-foreground">Allow customers to upload purchase receipts.</p>
              </div>
              <Switch
                id="enableReceiptUpload"
                name="enableReceiptUpload"
                defaultChecked={!!settings.enableReceiptUpload}
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="enableReferral">Referral program</Label>
                <p className="text-xs text-muted-foreground">Reward users for referring friends.</p>
              </div>
              <Switch id="enableReferral" name="enableReferral" defaultChecked={!!settings.enableReferral} />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" disabled={saving}>
            {saving ? "Saving…" : "Save settings"}
          </Button>
        </div>
      </form>
    </main>
  )
}
