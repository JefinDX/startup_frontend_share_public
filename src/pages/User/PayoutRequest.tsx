"use client";

import { useState } from "react";
import { BanknoteIcon as Bank, IndianRupee, QrCode } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";

export default function PayoutRequestSubmitForm() {
  const [paymentMethod, setPaymentMethod] = useState("bank");

  // Example payout calculation
  const baseAmount = 10000;
  const serviceCharge = baseAmount * 0.02; // 2% service charge
  const tax = baseAmount * 0.05; // 5% tax
  const finalAmount = baseAmount - serviceCharge - tax;

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="grid gap-8 md:grid-cols-2">
        <Card className="flex-1">
          <CardHeader>
            <CardTitle>Request Payout</CardTitle>
            <CardDescription>
              Choose your preferred payout method and enter your details
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <RadioGroup
              defaultValue="bank"
              onValueChange={setPaymentMethod}
              className="grid grid-cols-2 gap-4"
            >
              <div>
                <RadioGroupItem
                  value="bank"
                  id="bank"
                  className="peer sr-only"
                />
                <Label
                  htmlFor="bank"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <Bank className="mb-3 h-6 w-6" />
                  Bank Transfer
                </Label>
              </div>
              <div>
                <RadioGroupItem value="upi" id="upi" className="peer sr-only" />
                <Label
                  htmlFor="upi"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <QrCode className="mb-3 h-6 w-6" />
                  UPI
                </Label>
              </div>
            </RadioGroup>

            {paymentMethod === "bank" ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="accountName">Account Holder Name</Label>
                  <Input
                    id="accountName"
                    placeholder="Enter account holder name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accountNumber">Account Number</Label>
                  <Input
                    id="accountNumber"
                    placeholder="Enter account number"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ifsc">IFSC Code</Label>
                  <Input id="ifsc" placeholder="Enter IFSC code" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bankName">Bank Name</Label>
                  <Input id="bankName" placeholder="Enter bank name" />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="upiId">UPI ID</Label>
                  <Input
                    id="upiId"
                    placeholder="Enter UPI ID (e.g. name@upi)"
                  />
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button className="w-full">Request Payout</Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Settlement Details</CardTitle>
            <CardDescription>Breakdown of your payout amount</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Base Amount</span>
                <span className="font-medium">
                  ₹{baseAmount.toLocaleString()}
                </span>
              </div>
              <Separator />
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    Service Charge (2%)
                  </span>
                  <span className="text-red-500">
                    - ₹{serviceCharge.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    Tax Deduction (5%)
                  </span>
                  <span className="text-red-500">
                    - ₹{tax.toLocaleString()}
                  </span>
                </div>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold">Final Settlement</span>
                <div className="flex items-center gap-1 text-lg font-bold text-primary">
                  <IndianRupee className="h-4 w-4" />
                  {finalAmount.toLocaleString()}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// V0 original code below
//
// // "use client"

// import { useState } from "react"
// import { BanknoteIcon as Bank, IndianRupee, QrCode } from "lucide-react"

// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
// import { Separator } from "@/components/ui/separator"

// export default function PayoutForm() {
//   const [paymentMethod, setPaymentMethod] = useState("bank")

//   // Example payout calculation
//   const baseAmount = 10000
//   const serviceCharge = baseAmount * 0.02 // 2% service charge
//   const tax = baseAmount * 0.05 // 5% tax
//   const finalAmount = baseAmount - serviceCharge - tax

//   return (
//     <div className="container mx-auto p-4 md:p-8">
//       <div className="grid gap-8 md:grid-cols-2">
//         <Card className="flex-1">
//           <CardHeader>
//             <CardTitle>Request Payout</CardTitle>
//             <CardDescription>Choose your preferred payout method and enter your details</CardDescription>
//           </CardHeader>
//           <CardContent className="space-y-6">
//             <RadioGroup defaultValue="bank" onValueChange={setPaymentMethod} className="grid grid-cols-2 gap-4">
//               <div>
//                 <RadioGroupItem value="bank" id="bank" className="peer sr-only" />
//                 <Label
//                   htmlFor="bank"
//                   className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
//                 >
//                   <Bank className="mb-3 h-6 w-6" />
//                   Bank Transfer
//                 </Label>
//               </div>
//               <div>
//                 <RadioGroupItem value="upi" id="upi" className="peer sr-only" />
//                 <Label
//                   htmlFor="upi"
//                   className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
//                 >
//                   <QrCode className="mb-3 h-6 w-6" />
//                   UPI
//                 </Label>
//               </div>
//             </RadioGroup>

//             {paymentMethod === "bank" ? (
//               <div className="space-y-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="accountName">Account Holder Name</Label>
//                   <Input id="accountName" placeholder="Enter account holder name" />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="accountNumber">Account Number</Label>
//                   <Input id="accountNumber" placeholder="Enter account number" />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="ifsc">IFSC Code</Label>
//                   <Input id="ifsc" placeholder="Enter IFSC code" />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="bankName">Bank Name</Label>
//                   <Input id="bankName" placeholder="Enter bank name" />
//                 </div>
//               </div>
//             ) : (
//               <div className="space-y-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="upiId">UPI ID</Label>
//                   <Input id="upiId" placeholder="Enter UPI ID (e.g. name@upi)" />
//                 </div>
//               </div>
//             )}
//           </CardContent>
//           <CardFooter>
//             <Button className="w-full">Request Payout</Button>
//           </CardFooter>
//         </Card>

//         <Card>
//           <CardHeader>
//             <CardTitle>Settlement Details</CardTitle>
//             <CardDescription>Breakdown of your payout amount</CardDescription>
//           </CardHeader>
//           <CardContent className="space-y-6">
//             <div className="space-y-4">
//               <div className="flex items-center justify-between">
//                 <span className="text-muted-foreground">Base Amount</span>
//                 <span className="font-medium">₹{baseAmount.toLocaleString()}</span>
//               </div>
//               <Separator />
//               <div className="space-y-2">
//                 <div className="flex items-center justify-between text-sm">
//                   <span className="text-muted-foreground">Service Charge (2%)</span>
//                   <span className="text-red-500">- ₹{serviceCharge.toLocaleString()}</span>
//                 </div>
//                 <div className="flex items-center justify-between text-sm">
//                   <span className="text-muted-foreground">Tax Deduction (5%)</span>
//                   <span className="text-red-500">- ₹{tax.toLocaleString()}</span>
//                 </div>
//               </div>
//               <Separator />
//               <div className="flex items-center justify-between">
//                 <span className="text-lg font-semibold">Final Settlement</span>
//                 <div className="flex items-center gap-1 text-lg font-bold text-primary">
//                   <IndianRupee className="h-4 w-4" />
//                   {finalAmount.toLocaleString()}
//                 </div>
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   )
// }
