export interface ReceiptPhoto {
    id: string;
    base64: string;
}

export type ReceiptPhotosProps = {
    resetActionType: () => void;
    actionType: "Scan" | "Upload" | null;
    receiptPhotos: ReceiptPhoto[];
    addReceiptPhoto: (type: "Scan" | "Upload" | null) => Promise<void>
    removeReceiptPhoto: (index: number) => void;
    handleProcessPhotos: () => void;
};

export type ProcessingErrorProps = {
    message: string
    details: string
    expanded: boolean
}