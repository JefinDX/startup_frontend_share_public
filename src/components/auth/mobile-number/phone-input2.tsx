import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface PhoneInputProps {
  onNext: (phone: string, method: "mobile" | "email", email?: string) => void
}

export function PhoneInput({ onNext }: PhoneInputProps) {
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [method, setMethod] = useState<"mobile" | "email">("mobile")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const validatePhone = (value: string) => {
    const phoneRegex = /^[6-9]\d{9}$/
    return phoneRegex.test(value.replace(/\D/g, ""))
  }

  const validateEmail = (value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(value)
  }

  const handleSubmit = async () => {
    setError("")

    if (method === "mobile") {
      if (!phone.trim()) {
        setError("Please enter your mobile number")
        return
      }
      if (!validatePhone(phone)) {
        setError("Please enter a valid Indian mobile number (10 digits starting with 6-9)")
        return
      }
    } else {
      if (!email.trim()) {
        setError("Please enter your email address")
        return
      }
      if (!validateEmail(email)) {
        setError("Please enter a valid email address")
        return
      }
    }

    setLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))
    setLoading(false)

    onNext(phone || email, method, email)
  }

  const handlePhoneChange = (value: string) => {
    const cleaned = value.replace(/\D/g, "")
    if (cleaned.length <= 10) {
      setPhone(cleaned)
      setError("")
    }
  }

  const formatPhoneDisplay = (value: string) => {
    if (!value) return ""
    if (value.length <= 5) return value
    if (value.length <= 9) return `${value.slice(0, 5)} ${value.slice(5)}`
    return `${value.slice(0, 5)} ${value.slice(5, 9)} ${value.slice(9)}`
  }

  return (
    <Card className="border-0 md:border shadow-lg md:shadow-2xl">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl md:text-3xl text-center">Welcome to RewardsHub</CardTitle>
        {/* <CardDescription className="text-base">
          Sign in to your loyalty rewards account and start earning points
        </CardDescription> */}
      </CardHeader>

      <CardContent className="space-y-6">
        <Tabs
          value={method}
          onValueChange={(value) => {
            setMethod(value as "mobile" | "email")
            setError("")
            setPhone("")
            setEmail("")
          }}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-1 bg-muted">
            <TabsTrigger
              value="mobile"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Enter Your Mobile Number
            </TabsTrigger>
            {/* <TabsTrigger
              value="email"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Email
            </TabsTrigger> */}
          </TabsList>

          <TabsContent value="mobile" className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-semibold text-foreground">
                Mobile Number
              </label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-muted-foreground text-sm font-medium">+91</span>
                <Input
                  id="phone"
                  placeholder="Enter 10-digit mobile number"
                  value={phone}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  className="pl-10 pt-2.5 text-sm"
                  // maxLength="10"
                  maxLength={10}
                  autoComplete="tel"
                  onFocus={(e) => e.target.select()}
                />
              </div>
              {/* {phone && (
                <div className="text-xs text-muted-foreground flex items-center gap-2">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  +91 {formatPhoneDisplay(phone)}
                </div>
              )} */}
            </div>
          </TabsContent>

          {/* <TabsContent value="email" className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-semibold text-foreground">
                Email Address
              </label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setError("")
                }}
                className="text-base"
                autoComplete="email"
              />
            </div>
          </TabsContent> */}
        </Tabs>

        {error && (
          <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-3 flex gap-2">
            <span className="text-destructive text-xs md:text-sm flex-1">{error}</span>
          </div>
        )}

        <Button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full h-11 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          {loading ? "Sending OTP..." : "Continue"}
        </Button>

        {/* <p className="text-xs text-muted-foreground text-center">
          New here?{" "}
          <span className="text-primary font-semibold cursor-pointer hover:underline">Create a free account</span>
        </p> */}
      </CardContent>
    </Card>
  )
}
