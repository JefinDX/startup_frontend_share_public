"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

interface OpinionScaleQuestionProps {
  question: string
  minLabel: string
  maxLabel: string
  scale?: number
  required?: boolean
  description?: string
  onChange?: (value: number) => void
}

export default function OpinionScaleQuestion({
  question,
  minLabel,
  maxLabel,
  scale = 10,
  required = false,
  description,
  onChange,
}: OpinionScaleQuestionProps) {
  const [selectedValue, setSelectedValue] = useState<number | null>(null)

  const handleSelect = (value: number) => {
    setSelectedValue(value)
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

      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-sm text-muted-foreground">{minLabel}</span>
          <span className="text-sm text-muted-foreground">{maxLabel}</span>
        </div>

        <div className="flex justify-between gap-1">
          {Array.from({ length: scale }, (_, i) => i + 1).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => handleSelect(value)}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-md border text-sm font-medium transition-colors",
                selectedValue === value ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted/50",
              )}
              aria-label={`Rating ${value} out of ${scale}`}
            >
              {value}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
