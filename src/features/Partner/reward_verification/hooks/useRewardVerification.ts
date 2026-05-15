import { useState } from "react";
import { getRewardVerificationDetails } from "../utils/BackendApi";

type RewardVerificationResponse = {
    status: "success" | "failed";
    reward: string;
    message: string;
}

export default function useRewardVerification() {
    const [isScanning, setIsScanning] = useState(false)
    const [scanResponse, setScanResponse] = useState<RewardVerificationResponse | null>(null)
    const [isProcessing, setIsProcessing] = useState(false)

    const handleScanSuccess = async (data: string) => {
        setIsProcessing(true)
        setIsScanning(false)
        await verifyQrCode(data)
    }

    const verifyQrCode = async (qrValue: string) => {
        const data = await getRewardVerificationDetails(qrValue)
        setScanResponse(data)
        setIsProcessing(false)
    }

    const handleReset = () => {
        setScanResponse(null)
        // setIsScanning(false)
        setIsScanning(true)
    }

    return {
        isScanning,
        setIsScanning,
        scanResponse,
        isProcessing,
        handleScanSuccess,
        handleReset
    }
}