import { Card, CardContent } from "@/components/ui/card";
import { useUserContext } from "@/context/UserContext";
import { Check } from "lucide-react";
import { useEffect } from "react";

type ReceiptProcessedSuccessProps = {
    storeName: string;
    pointsCredited: number;
}

export default function ReceiptProcessedSuccess({ storeName, pointsCredited }: ReceiptProcessedSuccessProps) {
    const { refetch } = useUserContext()
    useEffect(() => {
        refetch()
    }, [])

    return (
        // <Card className="w-full max-w-md border-0 shadow-xl mt-4">
        <Card className="mt-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white border-0">
            <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="h-8 w-8" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Receipt Processed!</h2>
                {/* <p className="text-green-100">You've earned {scanResult.pointsEarned} points</p> */}
                <p className="text-green-100">You will be credited with <b>{pointsCredited} points</b> for the store <b>{storeName}</b> after receipt verification.</p>
            </CardContent>
        </Card>
    )
}