"use client"

import { useState } from "react"
// import useSWR from "swr"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import data from "@/data/partner/rewardsConfigData"
// const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function RewardsConfigPage() {
  // const { data } = useSWR("/api/rewards-config", fetcher)
  const [earnRate, setEarnRate] = useState<number>(data?.earnRate ?? 10)
  const [redeemRate, setRedeemRate] = useState<number>(data?.redeemRate ?? 10)
  const [expiry, setExpiry] = useState<string>(data?.expiryPolicy ?? "none")
  const [minPurchase, setMinPurchase] = useState<number>(data?.minPurchase ?? 0)

  const onSave = () => {
    alert("Saved (demo) — replace with server action or API call.")
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-balance">Rewards & Points Configuration</h1>
      <Card>
        <CardHeader>
          <CardTitle>Base Rules</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="earnRate">Earn rate (₹ per point)</Label>
            <Input
              id="earnRate"
              type="number"
              value={earnRate}
              onChange={(e) => setEarnRate(Number(e.target.value))}
              min={1}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="redeemRate">Redeem rate (points per ₹)</Label>
            <Input
              id="redeemRate"
              type="number"
              value={redeemRate}
              onChange={(e) => setRedeemRate(Number(e.target.value))}
              min={1}
            />
          </div>
          <div className="space-y-2">
            <Label>Expiry policy</Label>
            <Select value={expiry} onValueChange={setExpiry}>
              <SelectTrigger aria-label="Expiry policy">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No expiry</SelectItem>
                <SelectItem value="6m">6 months</SelectItem>
                <SelectItem value="12m">12 months</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="minPurchase">Minimum purchase for eligibility (₹)</Label>
            <Input
              id="minPurchase"
              type="number"
              value={minPurchase}
              onChange={(e) => setMinPurchase(Number(e.target.value))}
              min={0}
            />
          </div>
          <div className="col-span-full">
            <Button onClick={onSave}>Save</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Bonus Campaigns</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">Create boosters like 2x points weekends or referral bonuses.</p>
          <div className="flex flex-wrap items-end gap-3">
            <div className="space-y-1">
              <Label htmlFor="title">Title</Label>
              <Input id="title" placeholder="2x points this weekend" />
            </div>
            <div className="space-y-1">
              <Label htmlFor="bonus">Bonus</Label>
              <Input id="bonus" placeholder="e.g., 2x or 50 points" />
            </div>
            <Button onClick={() => alert("Create campaign (demo)")}>Create</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
