import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface OTPVerificationProps {
  phoneNumber: string
  verificationMethod: "mobile" | "email"
  onVerified: () => void
  onBack: () => void
  onMethodChange: (method: "mobile" | "email") => void
}

export function OTPVerification({
  phoneNumber,
  verificationMethod,
  onVerified,
  onBack,
  onMethodChange,
}: OTPVerificationProps) {
  const CodeExpirySeconds = 60
  const [otp, setOtp] = useState("")
  const [timeLeft, setTimeLeft] = useState(CodeExpirySeconds)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [showResendOptions, setShowResendOptions] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (intervalRef.current) clearInterval(intervalRef.current)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [loading])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleOtpChange = (value: string) => {
    const numbers = value.replace(/\D/g, "")
    if (numbers.length <= 6) {
      setOtp(numbers)
      setError("")
    }
  }

  const handleVerify = async () => {
    if (!otp || otp.length !== 6) {
      setError("Please enter a valid 6-digit OTP")
      return
    }

    setLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800))
    setLoading(false)

    if (otp === "123456") {
      onVerified()
    } else {
      setError("Invalid OTP. Please try again.")
      setOtp("")
    }
  }

  const handleResend = async () => {
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 500))
    setLoading(false)
    setTimeLeft(CodeExpirySeconds)
    setOtp("")
    setError("")
    setShowResendOptions(false)
  }

  const displayNumber = verificationMethod === "mobile" ? `+91 ${phoneNumber}` : phoneNumber

  return (
    <Card className="border-0 md:border shadow-lg md:shadow-2xl">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl md:text-3xl">
          Verify {verificationMethod === "mobile" ? "Phone" : "Email"}
        </CardTitle>
        {/* <CardDescription className="text-base">We&apos;ve sent a 6-digit code to {displayNumber}</CardDescription> */}
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Phone number verification display */}
        <div className="bg-secondary/40 border border-secondary rounded-lg p-4 flex items-center gap-3">
          <div className="text-2xl">✓</div>
          <div>
            <p className="text-xs text-muted-foreground">Verification OTP sent to</p>
            <p className="font-semibold text-foreground">{displayNumber}</p>
          </div>
        </div>

        {/* OTP Input */}
        <div className="space-y-2">
          <label htmlFor="otp" className="text-sm font-semibold text-foreground">
            Enter OTP Code
          </label>
          <Input
            id="otp"
            type="text"
            placeholder="000000"
            value={otp}
            onChange={(e) => handleOtpChange(e.target.value)}
            inputMode="numeric"
            // maxLength="6"
            maxLength={6}
            className="text-center text-2xl tracking-[0.5em] font-semibold letter-spacing-widest"
            autoComplete="one-time-code"
            autoFocus
          />
        </div>

        {/* Countdown Timer */}
        <div className="flex items-center justify-between bg-muted/40 rounded-lg p-4">
          <div className="flex-1">
            <p className="text-xs text-muted-foreground mb-1">Code expires in</p>
            <div className="flex items-center gap-2">
              <div className={`text-2xl font-bold font-mono ${timeLeft <= 30 ? "text-destructive" : "text-accent-foreground"}`}>
                {formatTime(timeLeft)}
              </div>
              <div className={`w-32 h-1.5 bg-border rounded-full overflow-hidden`}>
                <div
                  className={`h-full transition-all ${timeLeft <= 30 ? "bg-destructive" : "bg-accent"}`}
                  style={{ width: `${(timeLeft / CodeExpirySeconds) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-3 flex gap-2">
            <span className="text-destructive text-xs md:text-sm flex-1">{error}</span>
          </div>
        )}

        {/* Resend Options */}
        {timeLeft === 0 ? (
          <div className="space-y-3">
            <Button
              onClick={handleResend}
              disabled={loading}
              variant="outline"
              className="w-full h-11 font-semibold bg-transparent"
            >
              {loading ? "Resending..." : "Resend OTP"}
            </Button>
            {/* <button
              onClick={() => setShowResendOptions(!showResendOptions)}
              className="w-full text-sm text-primary hover:underline font-medium"
            >
              Try another way
            </button> */}
          </div>
        ) : (
          <div className="text-center">
            {/* <p className="text-xs text-muted-foreground mb-2">Didn&apos;t receive code?</p>
            <button
              onClick={() => setShowResendOptions(!showResendOptions)}
              className="text-sm text-primary hover:underline font-medium"
            >
              {showResendOptions ? "Hide options" : "Show resend options"}
            </button> */}
          </div>
        )}

        {/* {showResendOptions && (
          <div className="space-y-2">
            <button className="w-full p-3 border border-border rounded-lg hover:bg-muted transition-colors text-sm text-foreground font-medium">
              Resend via SMS
            </button>
            {verificationMethod === "mobile" && (
              <button
                onClick={() => {
                  onMethodChange("email")
                  handleResend()
                }}
                className="w-full p-3 border border-border rounded-lg hover:bg-muted transition-colors text-sm text-foreground font-medium"
              >
                Send to Email Instead
              </button>
            )}
          </div>
        )} */}

        <Button
          onClick={handleVerify}
          disabled={loading || otp.length !== 6}
          className="w-full h-11 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          {loading ? "Verifying..." : "Verify & Continue"}
        </Button>

        <Button onClick={onBack} variant="ghost" className="w-full text-foreground hover:bg-muted">
          Back to Phone Number
        </Button>
      </CardContent>
    </Card>
  )
}
