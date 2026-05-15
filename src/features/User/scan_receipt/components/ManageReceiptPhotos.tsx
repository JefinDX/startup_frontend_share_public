import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useState } from "react";
import { ReceiptPhotosProps } from "../types/types";
import ReceiptPhotoThumbnails from "./ReceiptPhotoThumbnail";
import ReceiptPhotoFullSize from "./ReceiptPhotoFullSize";

export default function ManageReceiptPhotos({ actionType, receiptPhotos, addReceiptPhoto, removeReceiptPhoto, handleProcessPhotos }: ReceiptPhotosProps) {
    const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null)

    return (
        <div className="mt-4 p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Receipt Photos ({receiptPhotos.length})
                </span>
                <Button
                    disabled={receiptPhotos.length > 4}
                    onClick={() => addReceiptPhoto(actionType)}
                    size="sm"
                    variant="outline"
                    className="h-9 w-9 p-0 border-blue-300 text-blue-600 bg-blue-50 bg-transparent"
                >
                    <Plus className="h-4 w-4" />
                </Button>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
                {receiptPhotos.map((photo, index) => (
                    <ReceiptPhotoThumbnails
                        index={index}
                        key={index}
                        photoBase64={photo.base64}
                        setSelectedImageIndex={setSelectedImageIndex}
                        totalPhotos={receiptPhotos.length}
                        removeReceiptPhoto={removeReceiptPhoto} />
                ))}
            </div>
            {receiptPhotos.length > 0 && (
                <Button onClick={handleProcessPhotos} className="w-full mt-3 bg-green-600 hover:bg-green-700 text-white">
                    Submit {receiptPhotos.length} Photo{receiptPhotos.length > 1 ? "s" : ""}
                </Button>
            )}

            {selectedImageIndex !== null && (
                <ReceiptPhotoFullSize
                    setSelectedImageIndex={setSelectedImageIndex}
                    photoBase64={receiptPhotos[selectedImageIndex].base64}
                    selectedImageIndex={selectedImageIndex}
                    totalImagesCount={receiptPhotos.length} />
            )}
        </div>
    )
}
