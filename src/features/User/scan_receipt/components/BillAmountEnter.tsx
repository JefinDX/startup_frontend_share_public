import { Dispatch, MutableRefObject, SetStateAction, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle }
    from "@/components/ui/card";
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { IndianRupee } from "lucide-react"

interface Props {
    billAmountParent: MutableRefObject<number | null>;
    closeBillAmountModal: () => void;
    uploadReceipts: () => Promise<string>;
    setProcessing: Dispatch<SetStateAction<boolean>>;
}

export default function BillAmountEnter(props: Props) {
    const [billAmount, setBillAmount] = useState<number | null>()

    const handleSubmitBill = async () => {
        if (!billAmount || billAmount <= 0) return
        props.billAmountParent.current = billAmount
        props.uploadReceipts()
        props.setProcessing(true)
    }

    return (
        <Card className="w-full max-w-sm">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <IndianRupee className="h-5 w-5 text-green-600" />
                    Enter Bill Amount
                </CardTitle>
                <CardDescription>Please enter the total amount from your receipt to calculate points</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="billAmount">Total Amount (₹)</Label>
                    <Input
                        autoFocus
                        id="billAmount"
                        type="number"
                        step="0.01"
                        min="0"
                        placeholder="0.00"
                        value={billAmount ? billAmount : ''}
                        // onChange={(e) => setBillAmount(+e.target.value)}
                        onChange={(e) => {
                            const value = e.target.value;
                            // Allow empty, or match pattern like "123", "123.4", "123.45"
                            if (value === '' || /^\d*\.?\d{0,2}$/.test(value)) {
                                setBillAmount(+value);
                            }
                        }}
                        // onChange={(e) => { setBillAmount(+parseFloat(e.target.value).toFixed(2)) }}
                        // onChange={(e) => setBillAmount(parseFloat(parseFloat(e.target.value).toFixed(2)))}
                        className="text-lg"
                    />
                </div>

                {/* {billAmount && Number.parseFloat(billAmount) > 0 && ( */}
                {(billAmount && billAmount > 0) ?
                    (<div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <div className="text-sm text-green-700 dark:text-green-300">
                            You'll earn {" "}
                            <span className="font-semibold">{Math.floor(billAmount / 10)} points</span>
                        </div>
                    </div>) : null
                }

                <div className="flex gap-3">
                    <Button
                        variant="outline"
                        onClick={() => {
                            // setShowBillAmountModal(false)
                            props.closeBillAmountModal()
                            setBillAmount(0)
                        }}
                        className="flex-1"
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSubmitBill}
                        // disabled={!billAmount || Number.parseFloat(billAmount) <= 0 || processing}
                        disabled={!billAmount || billAmount <= 0}
                        className="flex-1 bg-green-600 hover:bg-green-700"
                    >
                        Submit
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}