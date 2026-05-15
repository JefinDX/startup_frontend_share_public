import { Dispatch, SetStateAction } from "react";
import { X, Eye } from "lucide-react";

type ReceiptPhotoThumbnailsProps = {
    index: number;
    photoBase64: string;
    setSelectedImageIndex: Dispatch<SetStateAction<number | null>>;
    totalPhotos: number;
    removeReceiptPhoto: (index: number) => void;
}

export default function ReceiptPhotoThumbnails({ index, photoBase64, setSelectedImageIndex, totalPhotos, removeReceiptPhoto }: ReceiptPhotoThumbnailsProps) {
    return (
        <div key={index} className="relative flex-shrink-0 mt-1">
            <img
                src={`data:image/jpeg;base64,${photoBase64}`}
                alt={`Receipt ${index + 1}`}
                className="w-16 h-16 object-cover rounded-lg border-2 border-blue-200 dark:border-blue-600 cursor-pointer hover:opacity-80 transition-opacity"
                onClick={() => setSelectedImageIndex(index)} // Added click handler to open modal
            />
            <button
                onClick={() => setSelectedImageIndex(index)}
                className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center"
            >
                <Eye className="h-4 w-4 text-white" />
            </button>
            {index === totalPhotos - 1 && (
                <button
                    onClick={() => removeReceiptPhoto(index)}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600 z-10">
                    <X className="h-3 w-3" />
                </button>)}
        </div>
    )
}