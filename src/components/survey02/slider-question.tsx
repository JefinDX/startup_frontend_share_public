"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"

interface SliderQuestionProps {
  question: string
  min?: number
  max?: number
  step?: number
  defaultValue?: number
  prefix?: string
  suffix?: string
  required?: boolean
  description?: string
  onChange?: (value: number) => void
}

export default function SliderQuestion({
  question,
  min = 0,
  max = 100,
  step = 1,
  defaultValue = 0,
  prefix = "",
  suffix = "",
  required = false,
  description,
  onChange,
}: SliderQuestionProps) {
  const [value, setValue] = useState<number>(defaultValue)

  useEffect(() => {
    setValue(defaultValue)
  }, [defaultValue])

  const handleChange = (newValue: number[]) => {
    setValue(newValue[0])
    if (onChange) {
      onChange(newValue[0])
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value)
    if (!isNaN(newValue) && newValue >= min && newValue <= max) {
      setValue(newValue)
      if (onChange) {
        onChange(newValue)
      }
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

      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Slider value={[value]} min={min} max={max} step={step} onValueChange={handleChange} className="flex-1" />
          <div className="flex w-24 items-center">
            <Input
              type="number"
              value={value}
              onChange={handleInputChange}
              min={min}
              max={max}
              step={step}
              className="h-9"
            />
          </div>
        </div>

        <div className="flex justify-between text-sm text-muted-foreground">
          <span>
            {prefix}
            {min}
            {suffix}
          </span>
          <span>
            {prefix}
            {max}
            {suffix}
          </span>
        </div>
      </div>
    </div>
  )
}
