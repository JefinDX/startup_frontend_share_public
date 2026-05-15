import ManageReceiptPhotos from "./components/ManageReceiptPhotos";
import ScrollTips from "../../../components/ui_custom/ScrollTips";
// import ErrorMessage from "@/components/user/ErrorMessage";
import ReceiptScanUploadButtons from "./components/ReceiptScanUploadButtons";
import ReceiptProcessedSuccess from "./components/ReceiptProcessedSuccess";
import ModalReceiptUpload from "./components/ModalReceiptUpload";
import useScanReceipt from "./hooks/useScanReceipt";
import { ErrorMessageCard } from "@/components/ui_custom/error-message-card";
import { Card, CardContent } from "@/components/ui/card";

export default function ScanReceipt() {
  const { receiptPhotos, isReceiptProcessed, processingError, showBillAmountModal,
    pointsCreditedRef, billAmountRef, storeNameRef, actionTypeRef,
    removeReceiptPhoto, handleProcessPhotos, addReceiptPhoto, setShowBillAmountModal,
    setReceiptPhotos, uploadReceipts, resetActionType
  } = useScanReceipt()

  return (
    <Card className="border-2 border-dashed border-blue-300 dark:border-blue-600 bg-blue-50/50 dark:bg-blue-900/20">
      <CardContent className="px-3 py-4 text-center">

        <ReceiptScanUploadButtons
          isDisabled={receiptPhotos.length > 0}
          addReceiptPhoto={addReceiptPhoto} />

        <ScrollTips />

        {processingError &&
          <ErrorMessageCard
            message={processingError.message}
            details={processingError.details}
            onClose={() => { console.log("onClose executed") }}
            showCloseBtn={true}
            autoClose={{ value: true, duration: 30000 }}
            expandCollape={{ display: false, expanded: true }}
          />
        }

        {receiptPhotos.length > 0 && (
          <ManageReceiptPhotos
            resetActionType={resetActionType}
            actionType={actionTypeRef.current}
            receiptPhotos={receiptPhotos}
            addReceiptPhoto={addReceiptPhoto}
            removeReceiptPhoto={removeReceiptPhoto}
            handleProcessPhotos={handleProcessPhotos}
          />)}

        {isReceiptProcessed &&
          <ReceiptProcessedSuccess
            storeName={storeNameRef.current}
            pointsCredited={pointsCreditedRef.current} />}

        {showBillAmountModal && (
          <ModalReceiptUpload
            billAmountParent={billAmountRef}
            closeBillAmountModal={() => {
              setShowBillAmountModal(false)
            }}
            setReceiptPhotos={setReceiptPhotos}
            uploadReceipts={uploadReceipts}
          // setIsPointsCredited={setIsPointsCredited}
          />)}

      </CardContent>
    </Card>
  );
}
