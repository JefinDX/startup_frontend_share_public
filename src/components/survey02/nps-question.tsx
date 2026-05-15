"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

interface NPSQuestionProps {
  question: string
  required?: boolean
  description?: string
  onChange?: (value: number) => void
}

export default function NPSQuestion({ question, required = false, description, onChange }: NPSQuestionProps) {
  const [selectedValue, setSelectedValue] = useState<number | null>(null)

  const handleSelect = (value: number) => {
    setSelectedValue(value)
    if (onChange) {
      onChange(value)
    }
  }

  const getButtonColor = (value: number) => {
    if (selectedValue !== value) return ""

    if (value <= 6) return "bg-red-500 text-white border-red-500 hover:bg-red-600"
    if (value <= 8) return "bg-yellow-500 text-white border-yellow-500 hover:bg-yellow-600"
    return "bg-green-500 text-white border-green-500 hover:bg-green-600"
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

      <div className="space-y-4">
        <div className="flex flex-wrap justify-between gap-1">
          {Array.from({ length: 11 }, (_, i) => i).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => handleSelect(value)}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-md border text-sm font-medium transition-colors",
                getButtonColor(value),
                selectedValue === value ? "" : "hover:bg-muted/50",
              )}
              aria-label={`Rating ${value} out of 10`}
            >
              {value}
            </button>
          ))}
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Not at all likely</span>
          <span className="text-muted-foreground">Extremely likely</span>
        </div>
      </div>
    </div>
  )
}
