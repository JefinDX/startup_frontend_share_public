import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Img } from "react-image";
import { Receipt } from "../types/receipt";

type DisplayFullScreenReceiptProps = {
    fullscreenReceiptId: string
    fullscreenPhotoIndex: number
    setFullscreenReceiptId: React.Dispatch<React.SetStateAction<string | null>>
    setFullscreenPhotoIndex: React.Dispatch<React.SetStateAction<number>>
    receipt: Receipt | undefined
}

export default function DisplayFullScreenReceipt(props: DisplayFullScreenReceiptProps) {
    const { fullscreenReceiptId, fullscreenPhotoIndex, setFullscreenReceiptId, setFullscreenPhotoIndex, receipt } = props
    // const { receipt } = props

    // const [fullscreenReceiptId, setFullscreenReceiptId] = useState<string | null>(null)
    // const [fullscreenPhotoIndex, setFullscreenPhotoIndex] = useState(0)

    return (
        <Dialog open={fullscreenReceiptId !== null} onOpenChange={() => setFullscreenReceiptId(null)}>
            <DialogContent className="max-w-screen-lg max-h-screen w-screen h-screen p-0 bg-black/95">
                <DialogHeader>
                    <DialogTitle></DialogTitle>
                </DialogHeader>
                <div className="relative w-full h-full flex items-center justify-center">
                    {(() => {
                        return receipt ? (
                            <>
                                {receipt.receipts && receipt.receipts.length > 1 && (
                                    <>
                                        <button
                                            onClick={() => {
                                                if (receipt.receipts) {
                                                    const newIndex =
                                                        fullscreenPhotoIndex === 0 ? receipt.receipts.length - 1 : fullscreenPhotoIndex - 1
                                                    setFullscreenPhotoIndex(newIndex)
                                                }
                                            }}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all"
                                            aria-label="Previous photo"
                                        >
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                            </svg>
                                        </button>
                                        <button
                                            onClick={() => {
                                                if (receipt.receipts) {
                                                    const newIndex =
                                                        fullscreenPhotoIndex === receipt.receipts.length - 1 ? 0 : fullscreenPhotoIndex + 1
                                                    setFullscreenPhotoIndex(newIndex)
                                                }
                                            }}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all"
                                            aria-label="Next photo"
                                        >
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </button>
                                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/20 text-white text-sm px-3 py-2 rounded">
                                            {fullscreenPhotoIndex + 1} / {receipt.receipts.length}
                                        </div>
                                    </>
                                )}
                                {receipt.receipts && (
                                    <Img
                                        // src={`${import.meta.env.VITE_BACKEND_URL}/${receipt.receipts[fullscreenPhotoIndex]}` || "/placeholder.svg"}
                                        src={`/api/images/${receipt.receipts[fullscreenPhotoIndex]}` || "/placeholder.svg"}
                                        alt={`Fullscreen receipt ${receipt._id}`}
                                        // width={1920}
                                        // height={1080}
                                        className="object-contain w-full h-full"
                                        crossOrigin="anonymous"
                                    />
                                )}
                            </>
                        ) : null
                    })()}
                </div>
            </DialogContent>
        </Dialog>
    )
}

