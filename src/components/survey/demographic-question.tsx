"use client"

import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

interface DemographicQuestionProps {
  required?: boolean
  onChange?: (data: {
    age?: string
    gender?: string
    education?: string
    income?: string
  }) => void
}

export default function DemographicQuestion({ required = false, onChange }: DemographicQuestionProps) {
  const [data, setData] = useState({
    age: "",
    gender: "",
    education: "",
    income: "",
  })

  const handleChange = (field: string, value: string) => {
    const newData = { ...data, [field]: value }
    setData(newData)
    if (onChange) {
      onChange(newData)
    }
  }

  const ageRanges = ["Under 18", "18-24", "25-34", "35-44", "45-54", "55-64", "65 or older", "Prefer not to say"]

  const educationLevels = [
    "Less than high school",
    "High school graduate",
    "Some college",
    "Associate degree",
    "Bachelor's degree",
    "Master's degree",
    "Professional degree",
    "Doctorate",
    "Prefer not to say",
  ]

  const incomeRanges = [
    "Less than $25,000",
    "$25,000 - $49,999",
    "$50,000 - $74,999",
    "$75,000 - $99,999",
    "$100,000 - $149,999",
    "$150,000 or more",
    "Prefer not to say",
  ]

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium">
        Demographic Information
        {required && <span className="ml-1 text-red-500">*</span>}
      </h3>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="age">Age Range</Label>
          <Select value={data.age} onValueChange={(value) => handleChange("age", value)}>
            <SelectTrigger id="age">
              <SelectValue placeholder="Select your age range" />
            </SelectTrigger>
            <SelectContent>
              {ageRanges.map((range) => (
                <SelectItem key={range} value={range}>
                  {range}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Gender</Label>
          <RadioGroup value={data.gender} onValueChange={(value) => handleChange("gender", value)}>
            <div className="flex flex-col space-y-2">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="male" id="gender-male" />
                <Label htmlFor="gender-male">Male</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="female" id="gender-female" />
                <Label htmlFor="gender-female">Female</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="non-binary" id="gender-non-binary" />
                <Label htmlFor="gender-non-binary">Non-binary</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="other" id="gender-other" />
                <Label htmlFor="gender-other">Other</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="prefer-not-to-say" id="gender-prefer-not-to-say" />
                <Label htmlFor="gender-prefer-not-to-say">Prefer not to say</Label>
              </div>
            </div>
          </RadioGroup>
        </div>

        <div className="space-y-2">
          <Label htmlFor="education">Education Level</Label>
          <Select value={data.education} onValueChange={(value) => handleChange("education", value)}>
            <SelectTrigger id="education">
              <SelectValue placeholder="Select your education level" />
            </SelectTrigger>
            <SelectContent>
              {educationLevels.map((level) => (
                <SelectItem key={level} value={level}>
                  {level}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="income">Annual Household Income</Label>
          <Select value={data.income} onValueChange={(value) => handleChange("income", value)}>
            <SelectTrigger id="income">
              <SelectValue placeholder="Select your income range" />
            </SelectTrigger>
            <SelectContent>
              {incomeRanges.map((range) => (
                <SelectItem key={range} value={range}>
                  {range}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}
