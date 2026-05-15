type DisplaySelectedImageFullSizeProps = {
  imageUrl: string;
  selectedImageIndex?: number;
  totalImagesCount?: number;
}

export default function DisplaySelectedImageFullSize({ imageUrl, selectedImageIndex, totalImagesCount }: DisplaySelectedImageFullSizeProps) {
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
      <div className="relative max-w-full max-h-full">
        <img
          // src={`data:image/jpeg;base64,${imageUrl}` || "/placeholder.svg"}
          src={`${imageUrl}` || "/placeholder.svg"}
          // alt={`Receipt ${selectedImageIndex + 1} - Full View`}
          // className="max-w-full max-h-full object-contain rounded-lg"
          className="max-h-svh object-contain rounded-lg"
        />
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
          {/* {selectedImageIndex + 1} of {totalImagesCount} */}
        </div>
      </div>
    </div>
  )
}