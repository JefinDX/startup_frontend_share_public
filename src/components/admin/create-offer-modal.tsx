"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function CreateOfferModal({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    merchant: "",
    pointsCost: "",
    discount: "",
    category: "Dining",
    expiryDate: "",
    claimWindow: "7 days",
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = () => {
    if (!formData.title || !formData.merchant || !formData.pointsCost || !formData.expiryDate) {
      alert("Please fill in all required fields")
      return
    }

    onSave({
      ...formData,
      pointsCost: Number.parseInt(formData.pointsCost),
      expiryDate: new Date(formData.expiryDate),
      isActive: true,
    })

    setFormData({
      title: "",
      description: "",
      merchant: "",
      pointsCost: "",
      discount: "",
      category: "Dining",
      expiryDate: "",
      claimWindow: "7 days",
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create New Offer</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label htmlFor="title">Offer Title *</Label>
            <Input
              id="title"
              name="title"
              placeholder="e.g., 10% Discount at Pizza Palace"
              value={formData.title}
              onChange={handleInputChange}
            />
          </div>

          <div>
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="What the user gets with this offer"
              value={formData.description}
              onChange={handleInputChange}
            />
          </div>

          <div>
            <Label htmlFor="merchant">Merchant/Partner *</Label>
            <Input
              id="merchant"
              name="merchant"
              placeholder="e.g., Pizza Palace"
              value={formData.merchant}
              onChange={handleInputChange}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="category">Category</Label>
              <Select value={formData.category} onValueChange={(val) => handleSelectChange("category", val)}>
                <SelectTrigger id="category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Dining">Dining</SelectItem>
                  <SelectItem value="Wellness">Wellness</SelectItem>
                  <SelectItem value="Retail">Retail</SelectItem>
                  <SelectItem value="Entertainment">Entertainment</SelectItem>
                  <SelectItem value="Travel">Travel</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="pointsCost">Points Cost *</Label>
              <Input
                id="pointsCost"
                name="pointsCost"
                type="number"
                placeholder="500"
                value={formData.pointsCost}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="discount">Discount/Benefit</Label>
            <Input
              id="discount"
              name="discount"
              placeholder="e.g., 10% off, Free drink, Free service"
              value={formData.discount}
              onChange={handleInputChange}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="expiryDate">Expiry Date *</Label>
              <Input
                id="expiryDate"
                name="expiryDate"
                type="date"
                value={formData.expiryDate}
                onChange={handleInputChange}
              />
            </div>

            <div>
              <Label htmlFor="claimWindow">Claim Window</Label>
              <Select value={formData.claimWindow} onValueChange={(val) => handleSelectChange("claimWindow", val)}>
                <SelectTrigger id="claimWindow">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1 day">1 day</SelectItem>
                  <SelectItem value="3 days">3 days</SelectItem>
                  <SelectItem value="7 days">7 days</SelectItem>
                  <SelectItem value="14 days">14 days</SelectItem>
                  <SelectItem value="30 days">30 days</SelectItem>
                  <SelectItem value="Unlimited">Unlimited</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Create Offer</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
