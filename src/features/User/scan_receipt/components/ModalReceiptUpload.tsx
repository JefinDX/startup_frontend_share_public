import { Dispatch, SetStateAction, useState } from "react";
import { ReceiptPhoto } from "../types/types";
import UploadingReceipt from "./UploadingReceipt";
import BillAmountEnter from "./BillAmountEnter";

interface EnterBillAmountProps {
    // billAmountParent: useRef<number | null>
    billAmountParent: React.MutableRefObject<number | null>;
    closeBillAmountModal: () => void;
    setReceiptPhotos: Dispatch<SetStateAction<ReceiptPhoto[]>>
    uploadReceipts: () => Promise<string>;
    // setIsPointsCredited: Dispatch<SetStateAction<boolean>>;
};

export default function ModalReceiptUpload({ billAmountParent, closeBillAmountModal,
    setReceiptPhotos, uploadReceipts }: EnterBillAmountProps) {
    const [processing, setProcessing] = useState(false)
    // const [showBillAmountModal, setShowBillAmountModal] = useState(false)

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            {!processing ?
                <BillAmountEnter
                    billAmountParent={billAmountParent}
                    closeBillAmountModal={closeBillAmountModal}
                    uploadReceipts={uploadReceipts}
                    setProcessing={setProcessing}
                /> :
                <UploadingReceipt
                    setIsProcessing={setProcessing}
                    setReceiptPhotos={setReceiptPhotos}
                />}
        </div>
    )
}

