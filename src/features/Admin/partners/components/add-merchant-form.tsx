import type React from "react"
import { Dispatch, SetStateAction, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"
import { X, Plus, Loader2 } from "lucide-react"
import { addNewPartner } from "../utils/BackendApiCalls"
// import { partnerStores } from "@/data/merchants"
import { MerchantFormData, ReceiptKeywordField } from "../types/partners"
import { useToast } from "@/hooks/ui/use-toast"

type AddMerchantFormProps = {
  setIsOpen: Dispatch<SetStateAction<boolean>>
}

export default function AddMerchantForm({ setIsOpen }: AddMerchantFormProps) {
  const { toast } = useToast()

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [keywords, setKeywords] = useState<ReceiptKeywordField[]>([{ id: "1", value: "" }])
  const [errors, setErrors] = useState<Record<string, string>>({})

  const [formData, setFormData] = useState<MerchantFormData>({
    storeName: "",
    businessType: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    contactPerson: "",
    website: "",
  })

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleKeywordChange = (id: string, value: string) => {
    setKeywords((prev) => prev.map((kw) => (kw.id === id ? { ...kw, value } : kw)))
  }

  const addKeywordField = () => {
    const newId = (Math.max(...keywords.map((k) => Number.parseInt(k.id))) + 1).toString()
    setKeywords((prev) => [...prev, { id: newId, value: "" }])
  }

  const removeKeywordField = (id: string) => {
    if (keywords.length > 1) {
      setKeywords((prev) => prev.filter((kw) => kw.id !== id))
    }
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (formData.storeName.trim().length < 5) {
      newErrors.storeName = "Store name must be at least 5 characters long"
    }

    if (keywords.length < 2) {
      newErrors.keywords = "Minimum 2 keywords required from the receipt"
    } else {
      for (let keyword of keywords) {
        if (keyword.value.length < 5) {
          newErrors.keywordLength = "Minimum 5 characters required from the receipt keyword"
        }
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const clearFormData = () => {
    setFormData({
      storeName: "",
      businessType: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      contactPerson: "",
      website: "",
    })
    setKeywords([{ id: "1", value: "" }])
    setErrors({})
  }


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) {
      return
    }
    setLoading(true)

    const response = await addNewPartner(formData.storeName, keywords)
    if (response.status === "success") {
      setSuccess(true)
      setLoading(false)
      toast({ title: "New Merchant Added", variant: "default" })
      setIsOpen(false)
      setErrors({})
    } else {
      alert('error occured')
      setIsOpen(false)
    }

    /* Simulate API call */
    // setTimeout(() => {
    //   console.log("Form Data:", formData)
    //   console.log(
    //     "Keywords:",
    //     keywords.filter((k) => k.value.trim() !== ""),
    //   )
    //   setLoading(false)
    //   setSuccess(true)

    //   // Reset form after 2 seconds
    //   setTimeout(() => {
    //     setFormData({
    //       storeName: "",
    //       businessType: "",
    //       email: "",
    //       phone: "",
    //       address: "",
    //       city: "",
    //       state: "",
    //       zipCode: "",
    //       contactPerson: "",
    //       website: "",
    //     })
    //     setKeywords([{ id: "1", value: "" }])
    //     setSuccess(false)
    //   }, 2000)
    // }, 1000)

    /* MERCHANT DATA ADD FROM FORM */
    // const response = await addNewPartner(formData.storeName, keywords)
    // if (response.status === "success") {
    //   setSuccess(true)
    //   setLoading(false)
    // }

    /* ADD ALL EXISITNG STORES FROM DATA */
    // partnerStores.forEach((store) => {
    //   fetch(`${import.meta.env.VITE_BACKEND_URL}/admin/partners/add`, {
    //     method: "POST",
    //     credentials: "include",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify({
    //       storeName: store.name,
    //       receiptKeywords: store.keywords,
    //     })
    //   })
    //     .then(response => response.json())
    //     .then(res => {
    //       console.log(res)
    //       setSuccess(true)
    //       setLoading(false)
    //     })
    // });
  }

  return (
    <Card className="border-border">
      {/* <CardHeader className="border-b border-border">
        <CardTitle className="text-2xl">Merchant Details</CardTitle>
        <CardDescription>
          Fill in all the required information to add a new partner to your rewards platform
        </CardDescription>
      </CardHeader> */}

      <CardContent className="pt-6">
        {success && (
          <div className="mb-6 p-4 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg">
            <p className="text-green-800 dark:text-green-200 font-medium">✓ Merchant partner added successfully!</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Store Information Section */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Store Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* <div className="md:col-span-2">
                <label className="block text-sm font-medium text-foreground mb-2">Store Name *</label>
                <Input
                  type="text"
                  name="storeName"
                  value={formData.storeName}
                  onChange={handleFormChange}
                  placeholder="e.g., Fresh Mart Supermarket"
                  required
                  className="w-full"
                />
              </div> */}

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-foreground mb-2">Store Name *</label>
                <Input
                  type="text"
                  name="storeName"
                  value={formData.storeName}
                  onChange={handleFormChange}
                  placeholder="e.g., Fresh Mart Supermarket"
                  // minLength={3}
                  // required
                  className={`w-full ${errors.storeName ? "border-destructive focus:ring-destructive" : ""}`}
                />
                {errors.storeName && <p className="mt-1 text-sm text-destructive">{errors.storeName}</p>}
              </div>

              {/* <div>
                <label className="block text-sm font-medium text-foreground mb-2">Business Type *</label>
                <select
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleFormChange}
                  // required
                  className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Select business type</option>
                  <option value="supermarket">Supermarket</option>
                  <option value="convenience">Convenience Store</option>
                  <option value="specialty">Specialty Grocery</option>
                  <option value="discount">Discount Store</option>
                  <option value="organic">Organic/Natural Foods</option>
                  <option value="other">Other</option>
                </select>
              </div> */}

              {/* <div>
                <label className="block text-sm font-medium text-foreground mb-2">Website</label>
                <Input
                  type="url"
                  name="website"
                  value={formData.website}
                  onChange={handleFormChange}
                  placeholder="https://example.com"
                  className="w-full"
                />
              </div> */}
            </div>
          </div>

          {/* Keywords Section - Dynamic keyword fields */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Keywords</h3>
              {/* <span className="text-sm text-muted-foreground">Help customers find this partner</span> */}
            </div>

            <div className="space-y-3 bg-muted/30 p-4 rounded-lg border border-border">
              {keywords.map((keyword, index) => (
                <div key={keyword.id} className="flex items-center gap-2">
                  <div className="flex-1">
                    <Input
                      type="text"
                      value={keyword.value}
                      onChange={(e) => handleKeywordChange(keyword.id, e.target.value)}
                      // placeholder={`Keyword ${index + 1} (e.g., "organic", "fresh produce")`}
                      placeholder={`Keyword ${index + 1} from the receipt`}
                      className="w-full"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeKeywordField(keyword.id)}
                    disabled={keywords.length === 1}
                    className="p-2 hover:bg-destructive hover:text-destructive-foreground rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Remove keyword"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}

              {errors.keywords && <p className="mt-1 text-sm text-destructive">{errors.keywords}</p>}
              {errors.keywordLength && <p className="mt-1 text-sm text-destructive">{errors.keywordLength}</p>}

              <button
                type="button"
                onClick={addKeywordField}
                className="flex items-center gap-2 mt-4 text-primary hover:text-primary/80 font-medium text-sm transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Another Keyword
              </button>
            </div>
          </div>

          {/* Contact Information Section */}
          {/* <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Contact Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Contact Person *</label>
                <Input
                  type="text"
                  name="contactPerson"
                  value={formData.contactPerson}
                  onChange={handleFormChange}
                  placeholder="Full name"
                  required
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email *</label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleFormChange}
                  placeholder="contact@example.com"
                  required
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Phone Number *</label>
                <Input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleFormChange}
                  placeholder="+1 (555) 123-4567"
                  required
                  className="w-full"
                />
              </div>
            </div>
          </div> */}

          {/* Address Section */}
          {/* <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Business Address</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-foreground mb-2">Street Address *</label>
                <Input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleFormChange}
                  placeholder="123 Main Street"
                  required
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">City *</label>
                <Input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleFormChange}
                  placeholder="City"
                  required
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">State/Province *</label>
                <Input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleFormChange}
                  placeholder="State"
                  required
                  className="w-full"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-foreground mb-2">Zip/Postal Code *</label>
                <Input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleFormChange}
                  placeholder="12345"
                  required
                  className="w-full"
                />
              </div>
            </div>
          </div> */}

          {/* Submit Button */}
          <div className="flex gap-3 pt-4">
            <Button type="submit" disabled={loading} className="flex items-center gap-2">
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {loading ? "Adding Partner..." : "Add Merchant Partner"}
            </Button>
            <Button type="reset" variant="outline" onClick={clearFormData}>
              Clear Form
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
