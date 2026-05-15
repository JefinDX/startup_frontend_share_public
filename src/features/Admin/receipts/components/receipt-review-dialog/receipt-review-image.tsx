import { Dispatch, SetStateAction } from "react"
import { Img } from "react-image"
import { FullscreenIcon } from "lucide-react"
import { Receipt } from "../../types/receipt"

type ReceiptReviewImageProps = {
    receipt: Receipt,
    getSelectedPhotoIndex: (receiptId: string) => number,
    setSelectedPhoto: (receiptId: string, index: number) => void,
    setFullscreenReceiptId: Dispatch<SetStateAction<string | null>>,
    setFullscreenPhotoIndex: Dispatch<SetStateAction<number>>,
}

export default function ReceiptReviewImage(props: ReceiptReviewImageProps) {
    const { receipt, getSelectedPhotoIndex, setSelectedPhoto,
        setFullscreenReceiptId, setFullscreenPhotoIndex } = props

    return (
        <>
            {/* <div className="text-sm font-medium mb-2">Photo</div> */}
            <div className="bg-muted rounded-md overflow-auto flex items-center justify-center relative group">
                {(receipt.receipts) && receipt.receipts.length > 1 && (
                    <>
                        <button
                            onClick={() => {
                                const currentIndex = getSelectedPhotoIndex(receipt._id)
                                const newIndex = receipt.receipts ? (currentIndex === 0 ? receipt.receipts.length - 1 : currentIndex - 1) : 0
                                setSelectedPhoto(receipt._id, newIndex)
                            }}
                            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            aria-label="Previous photo"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M15 19l-7-7 7-7"
                                />
                            </svg>
                        </button>
                        <button
                            onClick={() => {
                                const currentIndex = getSelectedPhotoIndex(receipt._id)
                                const newIndex = receipt.receipts ? (currentIndex === receipt.receipts.length - 1 ? 0 : currentIndex + 1) : 0
                                setSelectedPhoto(receipt._id, newIndex)
                            }}
                            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            aria-label="Next photo"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </button>
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-black/60 text-white text-xs px-2 py-1 rounded">
                            {getSelectedPhotoIndex(receipt._id) + 1} / {receipt.receipts.length}
                        </div>
                    </>
                )}

                <button
                    onClick={() => {
                        setFullscreenReceiptId(receipt._id)
                        setFullscreenPhotoIndex(getSelectedPhotoIndex(receipt._id))
                    }}
                    className="absolute top-3 right-3 z-10 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="View fullscreen"
                >
                    <FullscreenIcon />
                </button>

                <Img
                    // To fix image CORS issue
                    // src={`${import.meta.env.VITE_BACKEND_URL}/images/${receipt.receipts?.at(getSelectedPhotoIndex(receipt._id))}` || "/placeholder.svg"}
                    src={`/api/images/${receipt.receipts?.at(getSelectedPhotoIndex(receipt._id))}` || "/placeholder.svg"}
                    alt={`Receipt ${receipt._id} photo`}
                    // width={600}
                    // height={800}
                    // className="rounded-md border w-full h-full object-cover"
                    className="object-contain"
                    crossOrigin="anonymous"
                />
            </div>

            {(receipt.receipts) && receipt.receipts.length > 1 && (
                <div className="space-y-2">
                    <div className="text-xs text-muted-foreground">Click to view</div>
                    <div className="flex gap-2 overflow-x-auto pb-2">
                        {receipt.receipts.map((src, i) => (
                            <button
                                key={i}
                                onClick={() => setSelectedPhoto(receipt._id, i)}
                                className={`flex-shrink-0 w-16 h-20 rounded border-2 overflow-hidden transition-all ${getSelectedPhotoIndex(receipt._id) === i
                                    ? "border-blue-500 ring-2 ring-blue-200"
                                    : "border-muted hover:border-gray-400"
                                    }`}>
                                <Img
                                    // src={src || "/placeholder.svg"}
                                    // src={`${import.meta.env.VITE_BACKEND_URL}/${src}` || "/placeholder.svg"}
                                    src={`/api/images/${src}` || "/placeholder.svg"}
                                    alt={`Thumbnail ${i + 1}`}
                                    width={64}
                                    height={80}
                                    // className="rounded-md border w-full h-full object-cover"
                                    // className="object-contain"
                                    className="w-full h-full object-cover"
                                    crossOrigin="anonymous"
                                />
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </>
    )
}
