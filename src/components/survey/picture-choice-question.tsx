"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

interface PictureOption {
  image: string
  label: string
}

interface PictureChoiceQuestionProps {
  question: string
  options: PictureOption[]
  multiple?: boolean
  required?: boolean
  description?: string
  onChange?: (selected: string | string[]) => void
}

export default function PictureChoiceQuestion({
  question,
  options,
  multiple = false,
  required = false,
  description,
  onChange,
}: PictureChoiceQuestionProps) {
  const [selected, setSelected] = useState<string[]>([])

  const handleSelect = (label: string) => {
    let newSelected: string[]

    if (multiple) {
      newSelected = selected.includes(label) ? selected.filter((item) => item !== label) : [...selected, label]
    } else {
      newSelected = [label]
    }

    setSelected(newSelected)
    if (onChange) {
      onChange(multiple ? newSelected : newSelected[0] || "")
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
        {multiple && <p className="mt-1 text-sm text-muted-foreground">Select all that apply</p>}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {options.map((option, index) => {
          const isSelected = selected.includes(option.label)
          return (
            <div
              key={index}
              className={cn(
                "relative cursor-pointer overflow-hidden rounded-lg border transition-all",
                isSelected ? "border-primary ring-2 ring-primary ring-offset-2" : "hover:border-muted-foreground/50",
              )}
              onClick={() => handleSelect(option.label)}
            >
              {isSelected && (
                <div className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="h-4 w-4" />
                </div>
              )}
              <div className="aspect-square w-full overflow-hidden">
                <img
                  src={option.image || "/placeholder.svg"}
                  alt={option.label}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="p-3 text-center">
                <p className="font-medium">{option.label}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
