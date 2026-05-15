import { Button } from "@/components/ui/button";
import { Camera, Upload } from "lucide-react";

type ReceiptScanUploadButtonsProps = {
  isDisabled: boolean;
  addReceiptPhoto: (type: "Scan" | "Upload") => Promise<void>
};

export default function ReceiptScanUploadButtons({ isDisabled, addReceiptPhoto }: ReceiptScanUploadButtonsProps) {
  return (
    <>
      <div className="mb-4">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Earn Points Now</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Scan or Upload your receipt to earn reward points.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          disabled={isDisabled}
          onClick={() => addReceiptPhoto("Scan")}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
          <Camera className="h-4 w-4 mr-2" />
          Scan Receipt
        </Button>
        <Button
          disabled={isDisabled}
          onClick={() => addReceiptPhoto("Upload")}
          variant="outline"
          className="flex-1 border-blue-300 text-blue-600 hover:bg-blue-50 bg-transparent">
          <Upload className="h-4 w-4 mr-2" />
          Upload Receipt
        </Button>
      </div>
    </>
  )
}