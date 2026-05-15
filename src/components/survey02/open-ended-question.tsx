"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Textarea } from "@/components/ui/textarea"

interface OpenEndedQuestionProps {
  question: string
  placeholder?: string
  maxLength?: number
  required?: boolean
  description?: string
  onChange?: (value: string) => void
  value?: string
}

export default function OpenEndedQuestion({
  question,
  placeholder = "Type your answer here...",
  maxLength,
  required = false,
  description,
  onChange,
  value = "",
}: OpenEndedQuestionProps) {
  const [inputValue, setInputValue] = useState<string>(value)

  useEffect(() => {
    setInputValue(value)
  }, [value])

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value
    if (maxLength && newValue.length > maxLength) return

    setInputValue(newValue)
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

      <div className="space-y-2">
        <Textarea
          placeholder={placeholder}
          value={inputValue}
          onChange={handleChange}
          className="min-h-[120px] resize-y"
        />

        {maxLength && (
          <div className="flex justify-end">
            <p className="text-sm text-muted-foreground">
              {inputValue.length}/{maxLength} characters
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
