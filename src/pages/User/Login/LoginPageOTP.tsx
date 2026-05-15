import { useState } from "react"
import { PhoneInput } from "@/components/auth/mobile-number/phone-input2"
import { OTPVerification } from "@/components/auth/mobile-number/otp-verification2"
// import { UserProfile } from "@/components/auth/mobile-number/user-profile2"
import { AuthHeader } from "@/components/auth/mobile-number/auth-header2"
import { Navigate } from "react-router-dom"

export default function LoginPageMobile() {
    const [step, setStep] = useState<"phone" | "otp" | "profile">("phone")
    const [phoneNumber, setPhoneNumber] = useState("")
    const [verificationMethod, setVerificationMethod] = useState<"mobile" | "email">("mobile")
    const [userEmail, setUserEmail] = useState("")

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background flex flex-col">
            <AuthHeader />

            {/* <main className="flex-1 flex items-center justify-center px-4 py-8 md:py-12"> */}
            <main className="flex-1 flex justify-center px-4 py-8 md:py-12">
                <div className="w-full max-w-md">
                    {step === "phone" && (
                        <PhoneInput
                            onNext={(phone, method, email) => {
                                setPhoneNumber(phone)
                                setVerificationMethod(method)
                                if (email) setUserEmail(email)
                                setStep("otp")
                            }}
                        />
                    )}

                    {step === "otp" && (
                        <OTPVerification
                            phoneNumber={phoneNumber}
                            verificationMethod={verificationMethod}
                            onVerified={() => setStep("profile")}
                            onBack={() => setStep("phone")}
                            onMethodChange={(method) => setVerificationMethod(method)}
                        />
                    )}

                    {step === "profile" && (
                        // <UserProfile
                        //     phoneNumber={phoneNumber}
                        //     verificationMethod={verificationMethod} />
                        <Navigate to={"/"} />
                    )}
                </div>
            </main>
        </div>
    )
}