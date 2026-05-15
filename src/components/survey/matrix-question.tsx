"use client"

import { useState } from "react"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

interface MatrixQuestionProps {
  question: string
  rows: string[]
  columns: string[]
  required?: boolean
  description?: string
  onChange?: (values: Record<string, string>) => void
}

export default function MatrixQuestion({
  question,
  rows,
  columns,
  required = false,
  description,
  onChange,
}: MatrixQuestionProps) {
  const [values, setValues] = useState<Record<string, string>>({})

  const handleChange = (row: string, value: string) => {
    const newValues = { ...values, [row]: value }
    setValues(newValues)
    if (onChange) {
      onChange(newValues)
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
        <table className="w-full min-w-[500px] border-collapse">
          <thead>
            <tr>
              <th className="p-2 text-left"></th>
              {columns.map((column, index) => (
                <th key={index} className="p-2 text-center text-sm font-medium">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className={cn(rowIndex % 2 === 0 ? "bg-muted/50" : "")}>
                <td className="p-2 text-sm font-medium">{row}</td>
                {columns.map((column, colIndex) => {
                  const id = `${row}-${column}`.replace(/\s+/g, "-").toLowerCase()
                  return (
                    <td key={colIndex} className="p-2 text-center">
                      <RadioGroup
                        value={values[row]}
                        onValueChange={(value) => handleChange(row, value)}
                        className="flex justify-center"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value={column} id={id} className="h-4 w-4" />
                          <Label htmlFor={id} className="sr-only">
                            {column}
                          </Label>
                        </div>
                      </RadioGroup>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
