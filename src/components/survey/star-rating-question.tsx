"use client"

import { useState } from "react"
import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface StarRatingQuestionProps {
  question: string
  maxStars?: number
  required?: boolean
  description?: string
  onChange?: (value: number) => void
}

export default function StarRatingQuestion({
  question,
  maxStars = 5,
  required = false,
  description,
  onChange,
}: StarRatingQuestionProps) {
  const [rating, setRating] = useState<number>(0)
  const [hoverRating, setHoverRating] = useState<number>(0)

  const handleRating = (value: number) => {
    setRating(value)
    if (onChange) {
      onChange(value)
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-medium">
          {question}
          {required && <span className="ml-1 text-red-500">*</span>}
        </h3>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>

      <div className="flex items-center gap-1">
        {Array.from({ length: maxStars }, (_, i) => i + 1).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => handleRating(value)}
            onMouseEnter={() => setHoverRating(value)}
            onMouseLeave={() => setHoverRating(0)}
            className="rounded-md p-1 transition-colors hover:bg-muted/50"
            aria-label={`Rate ${value} out of ${maxStars}`}
          >
            <Star
              className={cn(
                "h-8 w-8",
                (hoverRating ? value <= hoverRating : value <= rating)
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-muted-foreground",
              )}
            />
          </button>
        ))}

        {rating > 0 && (
          <span className="ml-2 text-sm text-muted-foreground">
            {rating} out of {maxStars}
          </span>
        )}
      </div>
    </div>
  )
}
