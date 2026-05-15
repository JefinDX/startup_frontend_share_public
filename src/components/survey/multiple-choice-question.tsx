"use client"

import { useState } from "react"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

interface MultipleChoiceQuestionProps {
  question: string
  options: string[]
  required?: boolean
  description?: string
  onChange?: (value: string) => void
}

export default function MultipleChoiceQuestion({
  question,
  options,
  required = false,
  description,
  onChange,
}: MultipleChoiceQuestionProps) {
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

      <RadioGroup value={value} onValueChange={handleChange} className="space-y-3">
        {options.map((option, index) => (
          <div
            key={index}
            className={cn(
              "flex items-center rounded-md border p-4 transition-colors",
              value === option ? "border-primary bg-primary/5" : "hover:bg-muted/50",
            )}
            onClick={() => handleChange(option)}
          >
            <RadioGroupItem value={option} id={`option-${index}`} className="mr-3" />
            <Label htmlFor={`option-${index}`} className="w-full cursor-pointer">
              {option}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  )
}
