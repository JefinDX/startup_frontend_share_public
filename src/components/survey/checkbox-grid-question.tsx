"use client"

import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

interface CheckboxGridQuestionProps {
  question: string
  rows: string[]
  columns: string[]
  required?: boolean
  description?: string
  onChange?: (values: Record<string, string[]>) => void
}

export default function CheckboxGridQuestion({
  question,
  rows,
  columns,
  required = false,
  description,
  onChange,
}: CheckboxGridQuestionProps) {
  const [values, setValues] = useState<Record<string, string[]>>({})

  const handleChange = (row: string, column: string, checked: boolean) => {
    const rowValues = values[row] || []

    const newRowValues = checked ? [...rowValues, column] : rowValues.filter((val) => val !== column)

    const newValues = { ...values, [row]: newRowValues }
    setValues(newValues)

    if (onChange) {
      onChange(newValues)
    }
  }

  const isChecked = (row: string, column: string): boolean => {
    return (values[row] || []).includes(column)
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
                      <div className="flex justify-center">
                        <Checkbox
                          id={id}
                          checked={isChecked(row, column)}
                          onCheckedChange={(checked) => handleChange(row, column, checked as boolean)}
                        />
                        <Label htmlFor={id} className="sr-only">
                          {row} - {column}
                        </Label>
                      </div>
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
