import { Card, CardContent } from "@/components/ui/card";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Progress } from "@/components/ui/progress";
import { ReceiptPhoto } from "../types/types";

type UploadingReceiptProps = {
    setIsProcessing: Dispatch<SetStateAction<boolean>>;
    setReceiptPhotos: Dispatch<SetStateAction<ReceiptPhoto[]>>;
};

export default function UploadingReceipt({ }: UploadingReceiptProps) {
    const [processingStep, setProcessingStep] = useState(0)

    // IMP - need to implement server events for receipt processing
    const processingSteps = [
        "Uploading receipt...",
        "Uploading receipt...",
        "Uploading receipt...",
        "Uploading receipt...",
        "Uploading receipt...",
        "Uploading receipt...",
        "Analyzing receipt...",
        "Analyzing receipt...",
        "Analyzing receipt...",
        "Analyzing receipt...",
        "Analyzing receipt...",
        "Analyzing receipt...",
        // "Extracting text...",
        // "Identifying retailer...",
        // "Calculating points...",
        // "Updating your account...",
    ]

    useEffect(() => {
        processReceipt()
    }, []);

    const processReceipt = async () => {
        setProcessingStep(0)

        // Simulate processing steps
        for (let i = 0; i < processingSteps.length; i++) {
            setProcessingStep(i)
            await new Promise((resolve) => setTimeout(resolve, 1000))
        }
    }

    return (
        // <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
        <>
            <Card className="w-full max-w-md border-0 shadow-xl mt-4">
                <CardContent className="p-8 text-center">
                    {/* <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Zap className="h-8 w-8 text-blue-600 dark:text-blue-400 animate-pulse" />
                </div> */}
                    <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Processing Receipt</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">{processingSteps[processingStep]}</p>
                    <Progress value={((processingStep + 1) / processingSteps.length) * 100} className="mb-4" />
                    {/* <p className="text-sm text-gray-500 dark:text-gray-400">
                        Step {processingStep + 1} of {processingSteps.length}
                    </p> */}
                </CardContent>
            </Card>
        </>
        // </div>
    )
}