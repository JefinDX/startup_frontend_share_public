"use client"

import type React from "react"

import { useState } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import { CalendarIcon, Clock } from "lucide-react"
import { Input } from "@/components/ui/input"

interface DateTimeQuestionProps {
  question: string
  includeTime?: boolean
  required?: boolean
  description?: string
  onChange?: (value: Date | null) => void
}

export default function DateTimeQuestion({
  question,
  includeTime = false,
  required = false,
  description,
  onChange,
}: DateTimeQuestionProps) {
  const [date, setDate] = useState<Date | null>(null)
  const [time, setTime] = useState<string>("")

  const handleDateChange = (newDate: Date | null) => {
    setDate(newDate)
    updateDateTime(newDate, time)
  }

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTime(e.target.value)
    updateDateTime(date, e.target.value)
  }

  const updateDateTime = (newDate: Date | null, newTime: string) => {
    if (!newDate) {
      if (onChange) onChange(null)
      return
    }

    if (includeTime && newTime) {
      const [hours, minutes] = newTime.split(":").map(Number)
      const dateTime = new Date(newDate)
      dateTime.setHours(hours, minutes)

      if (onChange) onChange(dateTime)
    } else {
      if (onChange) onChange(newDate)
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

      <div className="flex flex-wrap gap-4">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn("w-[240px] justify-start text-left font-normal", !date && "text-muted-foreground")}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {date ? format(date, "PPP") : "Select date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar mode="single" selected={date} onSelect={handleDateChange} initialFocus />
          </PopoverContent>
        </Popover>

        {includeTime && (
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <Input type="time" value={time} onChange={handleTimeChange} className="w-[150px]" />
          </div>
        )}
      </div>

      {date && (
        <p className="text-sm text-muted-foreground">
          Selected: {format(date, "PPP")}
          {includeTime && time && ` at ${time}`}
        </p>
      )}
    </div>
  )
}
