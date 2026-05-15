"use client"

import { useState, useEffect } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface DropdownQuestionProps {
  question: string
  options: string[]
  placeholder?: string
  required?: boolean
  description?: string
  onChange?: (value: string) => void
  value?: string
}

export default function DropdownQuestion({
  question,
  options,
  placeholder = "Select an option",
  required = false,
  description,
  onChange,
  value = "",
}: DropdownQuestionProps) {
  const [selectedValue, setSelectedValue] = useState<string>(value)

  useEffect(() => {
    setSelectedValue(value)
  }, [value])

  const handleChange = (newValue: string) => {
    setSelectedValue(newValue)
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

      <Select value={selectedValue} onValueChange={handleChange}>
        <SelectTrigger>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
