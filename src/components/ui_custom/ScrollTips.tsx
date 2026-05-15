import { useEffect, useState } from "react"

export default function ScrollTips() {
    const [currentTipIndex, setCurrentTipIndex] = useState(0)

    const tips = [
        "💡 Tip: For multiple receipts, submit the receipts separately",
        "💡 Tip: For long receipts, take multiple overlapping photos from top to bottom",
        "📱 Tip: Ensure good lighting and avoid shadows when scanning receipts",
        "🔍 Tip: Make sure all text is clearly visible and not blurry in your photos",
        "📄 Tip: Flatten crumpled receipts before scanning for better recognition",
        "⚡ Tip: Submit receipts within 24 hours for maximum point accuracy",
    ]

    // Auto-slide tips
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTipIndex((prev) => (prev + 1) % tips.length)
        }, 6000)

        return () => clearInterval(interval)
    }, [tips.length])

    const handleTipSwipe = (direction: "left" | "right") => {
        if (direction === "left") {
            setCurrentTipIndex((prev) => (prev + 1) % tips.length)
        } else {
            setCurrentTipIndex((prev) => (prev - 1 + tips.length) % tips.length)
        }
    }

    return (
        <div className="mt-3 bg-white/50 dark:bg-gray-800/50 rounded-lg p-2">
            <div
                className="relative overflow-hidden"
                onTouchStart={(e) => {
                    const startX = e.touches[0].clientX
                    const handleTouchEnd = (endEvent: TouchEvent) => {
                        const endX = endEvent.changedTouches[0].clientX
                        const diff = startX - endX
                        if (Math.abs(diff) > 50) {
                            handleTipSwipe(diff > 0 ? "left" : "right")
                        }
                        document.removeEventListener("touchend", handleTouchEnd)
                    }
                    document.addEventListener("touchend", handleTouchEnd)
                }}
            >
                <div
                    className="flex transition-transform duration-300 ease-in-out"
                    style={{ transform: `translateX(-${currentTipIndex * 100}%)` }}
                >
                    {tips.map((tip, index) => (
                        <div
                            key={index}
                            className="w-full flex-shrink-0 text-sm text-gray-500 dark:text-gray-400 text-center"
                        >
                            {tip}
                        </div>
                    ))}
                </div>
            </div>

            {/* Tip indicators */}
            <div className="flex justify-center gap-1 mt-2">
                {tips.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentTipIndex(index)}
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${index === currentTipIndex ? "bg-blue-500 dark:bg-blue-400" : "bg-gray-300 dark:bg-gray-600"
                            }`}
                    />
                ))}
            </div>
        </div>
    )
}