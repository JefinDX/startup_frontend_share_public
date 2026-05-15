"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface UserProfileProps {
  phoneNumber: string
  verificationMethod: "mobile" | "email"
}

export function UserProfile({ phoneNumber, verificationMethod }: UserProfileProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
  })
  const [loading, setLoading] = useState(false)
  const [completed, setCompleted] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleComplete = async () => {
    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      alert("Please enter your full name")
      return
    }

    if (verificationMethod === "email" && !formData.email.trim()) {
      alert("Please enter your email address")
      return
    }

    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setLoading(false)
    setCompleted(true)
  }

  const displayNumber = verificationMethod === "mobile" ? `+91 ${phoneNumber}` : phoneNumber

  if (completed) {
    return (
      <Card className="border-0 md:border shadow-lg md:shadow-2xl">
        <CardContent className="pt-12 pb-8 text-center space-y-6">
          <div className="flex justify-center">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-3xl">🎉</span>
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Welcome aboard!</h2>
            <p className="text-muted-foreground">Your account is all set. Start earning rewards on every purchase.</p>
          </div>
          <Button className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
            Go to Dashboard
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-0 md:border shadow-lg md:shadow-2xl">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl md:text-3xl">Complete Your Profile</CardTitle>
        <CardDescription className="text-base">Help us personalize your rewards experience</CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Verified Contact */}
        <div className="bg-secondary/40 border border-secondary rounded-lg p-4 flex items-center gap-3">
          <div className="text-2xl">✓</div>
          <div>
            <p className="text-xs text-muted-foreground">Verified {verificationMethod}</p>
            <p className="font-semibold text-foreground">{displayNumber}</p>
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="firstName" className="text-sm font-semibold text-foreground">
              First Name
            </label>
            <Input
              id="firstName"
              placeholder="Enter your first name"
              value={formData.firstName}
              onChange={(e) => handleInputChange("firstName", e.target.value)}
              className="text-base"
              autoComplete="given-name"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="lastName" className="text-sm font-semibold text-foreground">
              Last Name
            </label>
            <Input
              id="lastName"
              placeholder="Enter your last name"
              value={formData.lastName}
              onChange={(e) => handleInputChange("lastName", e.target.value)}
              className="text-base"
              autoComplete="family-name"
            />
          </div>

          {verificationMethod === "email" && (
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-semibold text-foreground">
                Email Address
              </label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="text-base"
                autoComplete="email"
              />
            </div>
          )}

          {verificationMethod === "mobile" && (
            <div className="bg-muted/40 rounded-lg p-4 text-sm">
              <p className="text-muted-foreground">
                We&apos;ll use <span className="font-semibold text-foreground">+91 {phoneNumber}</span> as your primary
                contact for important updates.
              </p>
            </div>
          )}
        </div>

        {/* Benefits */}
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 space-y-3">
          <p className="text-sm font-semibold text-foreground">You&apos;ll get:</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <span className="text-accent">⭐</span> Earn points on every purchase
            </li>
            <li className="flex items-center gap-2">
              <span className="text-accent">🎁</span> Exclusive member-only offers
            </li>
            <li className="flex items-center gap-2">
              <span className="text-accent">🏆</span> VIP tier benefits
            </li>
          </ul>
        </div>

        <Button
          onClick={handleComplete}
          disabled={loading}
          className="w-full h-11 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          {loading ? "Creating Account..." : "Complete Sign Up"}
        </Button>

        <p className="text-xs text-muted-foreground text-center">
          By signing up, you agree to our{" "}
          <span className="text-primary font-semibold cursor-pointer hover:underline">Terms of Service</span>
        </p>
      </CardContent>
    </Card>
  )
}
