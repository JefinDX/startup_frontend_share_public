import { useState, useCallback, useRef } from "react";
import { takeCapacitorCameraPhoto } from "../utils/CapacitorCamera";
import { uploadReceiptAPI } from "../utils/BackendApiCalls";
import { ProcessingErrorProps, ReceiptPhoto } from "../types/types";

export default function useScanReceipt() {
    const [receiptPhotos, setReceiptPhotos] = useState<ReceiptPhoto[]>([]);
    const [showBillAmountModal, setShowBillAmountModal] = useState(false);
    const [isReceiptProcessed, setIsReceiptProcessed] = useState(false);
    const [processingError, setProcessingError] = useState<ProcessingErrorProps | null>(null)

    const actionTypeRef = useRef<"Scan" | "Upload" | null>(null);
    const billAmountRef = useRef<number | null>(null);
    const pointsCreditedRef = useRef<number>(0);
    const storeNameRef = useRef<string>("");

    const handleProcessingError = useCallback((action: 'error' | 'toggle' | 'clear', errorMessage?: string) => {
        if (action === 'error') {
            setProcessingError({
                message: "ERROR",
                details: errorMessage || "",
                expanded: true,
            })
        } else if (action === 'toggle') {
            setProcessingError(prev => prev ? { ...prev, expanded: !prev.expanded } : null)
        } else if (action === 'clear') {
            setProcessingError(null)
        }
    }, [])

    const takePicture = useCallback(async (type: "Scan" | "Upload" | null): Promise<string> => {
        setIsReceiptProcessed(false);
        try {
            return await takeCapacitorCameraPhoto(type)
        } catch (error) {
            console.error("Error taking picture:", error);
            throw error;
        }
    }, []);

    const addReceiptPhoto = useCallback(async (type: "Scan" | "Upload" | null) => {
        try {
            handleProcessingError("clear")
            const newPhoto = await takePicture(type);
            setReceiptPhotos((prev) => [
                ...prev,
                {
                    id: Date.now().toString(),
                    base64: newPhoto,
                },
            ]);
            actionTypeRef.current = type;
        } catch (error) {
            console.error("Error adding receipt photo:", error);
        }
    }, []);

    const removeReceiptPhoto = useCallback((index: number) => {
        setReceiptPhotos((prev) => prev.filter((_, i) => i !== index));
    }, []);

    const handleProcessPhotos = useCallback(() => {
        setShowBillAmountModal(true);
    }, []);

    // IMP -- faking server events/webhooks here using timeout -- must fix
    // Uploading all images together as array
    const uploadReceipts = useCallback(async () => {
        try {
            const res = await uploadReceiptAPI({
                receiptPhotos,
                billAmount: billAmountRef.current
            })
            if (res.status === "SUCCESS") {
                pointsCreditedRef.current = res.pointsCredited;
                storeNameRef.current = res.storeName;
                setIsReceiptProcessed(true)
            } else {
                handleProcessingError("error", res.messageToUser)
            }
            setReceiptPhotos([])
            setShowBillAmountModal(false)
        } catch (error) {
            console.error("Error uploading photos:", error);
        }
        return ("UPLOADED")
    }, [receiptPhotos]);

    const resetActionType = useCallback(() => {
        actionTypeRef.current = null;
    }, []);

    return {
        receiptPhotos, addReceiptPhoto, processingError,
        resetActionType, actionTypeRef, removeReceiptPhoto, handleProcessPhotos,
        isReceiptProcessed, storeNameRef, pointsCreditedRef, showBillAmountModal,
        billAmountRef, setShowBillAmountModal, setReceiptPhotos, uploadReceipts,
        handleProcessingError
    }
}
