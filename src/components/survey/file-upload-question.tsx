"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Upload, X, FileText } from "lucide-react"
import { cn } from "@/lib/utils"

interface FileUploadQuestionProps {
  question: string
  acceptedFileTypes?: string
  maxFileSize?: number
  multiple?: boolean
  required?: boolean
  description?: string
  onChange?: (files: File[]) => void
}

export default function FileUploadQuestion({
  question,
  acceptedFileTypes = "",
  maxFileSize = 5, // in MB
  multiple = false,
  required = false,
  description,
  onChange,
}: FileUploadQuestionProps) {
  const [files, setFiles] = useState<File[]>([])
  const [error, setError] = useState<string>("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || [])

    // Validate file size
    const oversizedFiles = selectedFiles.filter((file) => file.size > maxFileSize * 1024 * 1024)
    if (oversizedFiles.length > 0) {
      setError(`Some files exceed the maximum size of ${maxFileSize}MB`)
      return
    }

    const newFiles = multiple ? [...files, ...selectedFiles] : selectedFiles
    setFiles(newFiles)
    setError("")

    if (onChange) {
      onChange(newFiles)
    }

    // Reset the input value to allow uploading the same file again
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const removeFile = (index: number) => {
    const newFiles = [...files]
    newFiles.splice(index, 1)
    setFiles(newFiles)

    if (onChange) {
      onChange(newFiles)
    }
  }

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B"
    else if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB"
    else return (bytes / (1024 * 1024)).toFixed(2) + " MB"
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-medium">
          {question}
          {required && <span className="ml-1 text-red-500">*</span>}
        </h3>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
        <p className="mt-1 text-sm text-muted-foreground">
          Maximum file size: {maxFileSize}MB
          {acceptedFileTypes && ` • Accepted formats: ${acceptedFileTypes}`}
        </p>
      </div>

      <div
        className={cn(
          "flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-6",
          error ? "border-red-500" : "border-muted-foreground/25",
        )}
      >
        <input
          type="file"
          ref={fileInputRef}
          accept={acceptedFileTypes}
          multiple={multiple}
          onChange={handleFileChange}
          className="hidden"
          id="file-upload"
        />

        <div className="flex flex-col items-center justify-center space-y-2 text-center">
          <Upload className="h-10 w-10 text-muted-foreground" />
          <h4 className="text-base font-medium">Drag and drop your file{multiple ? "s" : ""} here</h4>
          <p className="text-sm text-muted-foreground">or</p>
          <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
            Browse files
          </Button>
        </div>
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      {files.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Uploaded files:</h4>
          <ul className="space-y-2">
            {files.map((file, index) => (
              <li key={index} className="flex items-center justify-between rounded-md border p-2">
                <div className="flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">{file.name}</p>
                    <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeFile(index)}
                  className="h-8 w-8 p-0"
                >
                  <X className="h-4 w-4" />
                  <span className="sr-only">Remove file</span>
                </Button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
