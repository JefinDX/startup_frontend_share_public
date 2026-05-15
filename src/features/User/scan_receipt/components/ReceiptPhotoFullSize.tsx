import { Dispatch, SetStateAction } from "react";
import { X } from "lucide-react";

type DisplaySelectedImageFullSizeProps = {
    setSelectedImageIndex: Dispatch<SetStateAction<number | null>>;
    photoBase64: string;
    selectedImageIndex: number;
    totalImagesCount: number;
}

export default function ReceiptPhotoFullSize({ setSelectedImageIndex, photoBase64, selectedImageIndex, totalImagesCount }: DisplaySelectedImageFullSizeProps) {
    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
            <div className="relative max-w-full max-h-full">
                <button
                    onClick={() => setSelectedImageIndex(null)}
                    className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 z-10 transition-colors"
                >
                    <X className="h-5 w-5" />
                </button>
                <img
                    src={`data:image/jpeg;base64,${photoBase64}` || "/placeholder.svg"}
                    // src={`${photoBase64}` || "/placeholder.svg"}
                    alt={`Receipt ${selectedImageIndex + 1} - Full View`}
                    // className="max-w-full max-h-full object-contain rounded-lg"
                    className="max-h-svh object-contain rounded-lg"
                />
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                    {selectedImageIndex + 1} of {totalImagesCount}
                </div>
            </div>
        </div>
    )
}