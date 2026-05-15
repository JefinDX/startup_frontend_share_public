"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface DichotomousQuestionProps {
  question: string
  yesLabel?: string
  noLabel?: string
  required?: boolean
  description?: string
  onChange?: (value: boolean | null) => void
}

export default function DichotomousQuestion({
  question,
  yesLabel = "Yes",
  noLabel = "No",
  required = false,
  description,
  onChange,
}: DichotomousQuestionProps) {
  const [value, setValue] = useState<boolean | null>(null)

  const handleSelect = (selected: boolean) => {
    setValue(selected)
    if (onChange) {
      onChange(selected)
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

      <div className="flex gap-4">
        <Button
          type="button"
          variant="outline"
          className={cn("flex-1", value === true && "border-primary bg-primary/5 text-primary")}
          onClick={() => handleSelect(true)}
        >
          {yesLabel}
        </Button>
        <Button
          type="button"
          variant="outline"
          className={cn("flex-1", value === false && "border-primary bg-primary/5 text-primary")}
          onClick={() => handleSelect(false)}
        >
          {noLabel}
        </Button>
      </div>
    </div>
  )
}
