"use client"

import { useState } from "react"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

interface LikertScaleQuestionProps {
  question: string
  options?: string[]
  required?: boolean
  description?: string
  onChange?: (value: string) => void
}

export default function LikertScaleQuestion({
  question,
  options = ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"],
  required = false,
  description,
  onChange,
}: LikertScaleQuestionProps) {
  const [value, setValue] = useState<string>("")

  const handleChange = (newValue: string) => {
    setValue(newValue)
    if (onChange) {
      onChange(newValue)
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

      <div className="overflow-x-auto">
        <RadioGroup value={value} onValueChange={handleChange} className="grid w-full grid-cols-5 gap-2">
          {options.map((option, index) => (
            <div
              key={index}
              className={cn(
                "flex flex-col items-center justify-between rounded-md border p-3 text-center transition-colors",
                value === option ? "border-primary bg-primary/5" : "hover:bg-muted/50",
              )}
              onClick={() => handleChange(option)}
            >
              <RadioGroupItem value={option} id={`likert-${index}`} className="sr-only" />
              <Label htmlFor={`likert-${index}`} className="cursor-pointer text-sm">
                {option}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>
    </div>
  )
}
