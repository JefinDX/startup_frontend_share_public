import { useEffect, useMemo, useState } from "react"
import { Img } from "react-image";
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { FullscreenIcon, X } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type Receipt = {
  _id: string
  user_email: string
  store_name: string
  bill_amount: number
  reward_points?: number
  created_at: string
  review_status: "pending" | "approved" | "rejected"
  receipts?: any[]
  auditLog?: {
    reviewedBy: string
    reviewedAt: string
    timeToReview: string
    device: string
    ipAddress: string
    remarks: string
  }
  // ocr: { store: string; date: string; total: number }
  // photos: string[]
}

const DATA: Receipt[] = [
  {
    _id: "r_1001",
    user_email: "Aanya Kapoor",
    store_name: "Cafe Bloom",
    bill_amount: 540,
    created_at: "2025-10-03",
    review_status: "pending",
    // ocr: { store: "Cafe Bloom", date: "2025-10-03", total: 540 },
    // photos: ["/receipt-photo-1.jpg", "/receipt-photo-2.jpg"],
  },
  {
    _id: "r_1002",
    user_email: "Rohit Patel",
    store_name: "Urban Mart",
    bill_amount: 2999,
    created_at: "2025-10-04",
    review_status: "pending",
    // ocr: { store: "Urban Mart", date: "2025-10-04", total: 2999 },
    // photos: ["/receipt-photo-1.jpg"],
  },
  {
    _id: "r_1003",
    user_email: "Meera Shah",
    store_name: "FitHub",
    bill_amount: 799,
    created_at: "2025-10-05",
    review_status: "approved",
    // ocr: { store: "FitHub", date: "2025-10-05", total: 799 },
    // photos: ["/receipt-photo-1.jpg"],
  },
]

export function ReceiptReviewTable({ status, showFilters }: { status: Receipt["review_status"], showFilters: boolean }) {
  const [rows, setRows] = useState<Receipt[]>([])
  const [remarks, setRemarks] = useState<Record<string, string>>({})
  const [selectedPhotos, setSelectedPhotos] = useState<Record<string, number>>({})
  // const filtered = useMemo(() => rows.filter((r) => r.review_status === status), [rows, status])
  const [flaggedReceipts, setFlaggedReceipts] = useState<Record<string, string>>({})
  // const [showFilters, setShowFilters] = useState(false)

  const [fullscreenReceiptId, setFullscreenReceiptId] = useState<string | null>(null)
  const [fullscreenPhotoIndex, setFullscreenPhotoIndex] = useState(0)

  const [filterMerchant, setFilterMerchant] = useState("all")
  const [filterUser, setFilterUser] = useState("")
  const [filterDateFrom, setFilterDateFrom] = useState("")
  const [filterDateTo, setFilterDateTo] = useState("")
  const [sortBy, setSortBy] = useState("date-desc")

  useEffect(() => {
    fetch(`${import.meta.env.VITE_BACKEND_URL}/admin/receipts/` + status,
      {
        method: "GET",
        credentials: "include",
        headers: { "Content-Type": "application/json" }
      })
      .then(response => response.json())
      .then(res => {
        setRows(res)
      })
  }, [])

  const reviewReceipt = (receiptId: string, reviewDecision: string) => {
    fetch(`${import.meta.env.VITE_BACKEND_URL}/admin/receipts/review`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        receiptId,
        reviewDecision
      })
    })
      .then(response => response.json())
      .then(res => {
        console.log(res)
        // setSuccessOpen(true)
      })
  }

  const filtered = useMemo(() => {
    let result = rows.filter((r) => r.review_status === status)

    if (filterMerchant !== "all") {
      result = result.filter((r) => r.store_name === filterMerchant)
    }
    if (filterUser) {
      result = result.filter((r) => r.user_email.toLowerCase().includes(filterUser.toLowerCase()))
    }
    if (filterDateFrom) {
      result = result.filter((r) => r.created_at >= filterDateFrom)
    }
    if (filterDateTo) {
      result = result.filter((r) => r.created_at <= filterDateTo)
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case "date-asc":
          return new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        case "date-desc":
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        case "amount-asc":
          return a.bill_amount - b.bill_amount
        case "amount-desc":
          return b.bill_amount - a.bill_amount
        case "user-asc":
          return a.user_email.localeCompare(b.user_email)
        default:
          return 0
      }
    })

    return result
  }, [rows, status, filterMerchant, filterUser, filterDateFrom, filterDateTo, sortBy])

  const merchants = Array.from(new Set(DATA.map((r) => r.store_name)))

  function approve(id: string) {
    reviewReceipt(id, "approved")
    // setRows((prev) => prev.map((r) => (r._id === id ? { ...r, status: "approved" } : r)))
    setRows((prev) =>
      prev.map((r) =>
        r._id === id
          ? {
            ...r,
            status: "approved",
            auditLog: {
              reviewedBy: "Current Admin",
              reviewedAt: new Date().toLocaleString(),
              timeToReview: "3m 12s",
              device: "Desktop",
              ipAddress: "192.168.1.105",
              remarks: remarks[id] || "Approved",
            },
          }
          : r,
      ),
    )
  }

  function reject(id: string) {
    reviewReceipt(id, "rejected")
    // setRows((prev) => prev.map((r) => (r._id === id ? { ...r, status: "rejected" } : r)))
    setRows((prev) =>
      prev.map((r) =>
        r._id === id
          ? {
            ...r,
            status: "rejected",
            auditLog: {
              reviewedBy: "Current Admin",
              reviewedAt: new Date().toLocaleString(),
              timeToReview: "2m 08s",
              device: "Desktop",
              ipAddress: "192.168.1.105",
              remarks: remarks[id] || "Rejected",
            },
          }
          : r,
      ),
    )
  }

  function getSelectedPhotoIndex(receiptId: string): number {
    return selectedPhotos[receiptId] ?? 0
  }

  function setSelectedPhoto(receiptId: string, index: number) {
    setSelectedPhotos((prev) => ({ ...prev, [receiptId]: index }))
  }

  return (
    <div className="space-y-4">

      {/* <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)} className="gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
            />
          </svg>
          {showFilters ? "Hide Filters" : "Show Filters"}
        </Button>
      </div> */}

      {showFilters && (
        <div className="bg-muted p-4 rounded-lg space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
            <div>
              <Label className="text-xs">Merchant</Label>
              <Select value={filterMerchant} onValueChange={setFilterMerchant}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Merchants</SelectItem>
                  {merchants.map((m) => (
                    <SelectItem key={m} value={m}>
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs">User</Label>
              <Input
                placeholder="Search user..."
                value={filterUser}
                onChange={(e) => setFilterUser(e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label className="text-xs">Date From</Label>
              <Input
                type="date"
                value={filterDateFrom}
                onChange={(e) => setFilterDateFrom(e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label className="text-xs">Date To</Label>
              <Input
                type="date"
                value={filterDateTo}
                onChange={(e) => setFilterDateTo(e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label className="text-xs">Sort By</Label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date-desc">Date (Newest)</SelectItem>
                  <SelectItem value="date-asc">Date (Oldest)</SelectItem>
                  <SelectItem value="amount-desc">Amount (High)</SelectItem>
                  <SelectItem value="amount-asc">Amount (Low)</SelectItem>
                  <SelectItem value="user-asc">User (A-Z)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>)}


      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>User Email</TableHead>
            <TableHead>Partner Store</TableHead>
            {/* <TableHead className="text-right">Bill Amount</TableHead>
            <TableHead className="text-right">Reward Points</TableHead> */}
            <TableHead>Bill Amount</TableHead>
            <TableHead>Reward Points</TableHead>
            <TableHead>Submitted Date</TableHead>
            <TableHead>Receipts Count</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map((r) => (
            <TableRow key={r._id}>
              <TableCell className="font-mono">{r._id.slice(-5)}</TableCell>
              <TableCell>{r.user_email}</TableCell>
              <TableCell>{r.store_name}</TableCell>
              {/* <TableCell className="text-right">{r.amount}</TableCell> */}
              <TableCell>{r.bill_amount}</TableCell>
              <TableCell>{r.reward_points}</TableCell>
              <TableCell>{new Date(r.created_at).toLocaleString()}</TableCell>
              <TableCell>{r.receipts?.length}</TableCell>
              {/* <TableCell className="text-right"> */}
              <TableCell>
                <div className="flex justify-end gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline">
                        View
                      </Button>
                    </DialogTrigger>
                    {/* <DialogContent className="max-w-5xl h-full"> */}
                    {/* <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto"> */}
                    <DialogContent className="max-w-4xl">
                      <DialogHeader>
                        <DialogTitle>Receipt {r._id}</DialogTitle>
                      </DialogHeader>

                      <div className="grid gap-6 md:grid-cols-3">
                        <div className="md:col-span-2 space-y-3 overflow-auto h-[80vh]">
                          {/* <div className="text-sm font-medium mb-2">Photo</div> */}
                          {/* <div className="bg-muted rounded-md overflow-hidden flex items-center justify-center min-h-[400px]"> */}
                          {/* <div className="bg-muted rounded-md overflow-hidden flex items-center justify-center min-h-[400px] relative group"> */}
                          <div className="bg-muted rounded-md overflow-auto flex items-center justify-center relative group">
                            {(r.receipts) && r.receipts.length > 1 && (
                              <>
                                <button
                                  onClick={() => {
                                    const currentIndex = getSelectedPhotoIndex(r._id)
                                    const newIndex = r.receipts ? (currentIndex === 0 ? r.receipts.length - 1 : currentIndex - 1) : 0
                                    setSelectedPhoto(r._id, newIndex)
                                  }}
                                  className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                  aria-label="Previous photo"
                                >
                                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M15 19l-7-7 7-7"
                                    />
                                  </svg>
                                </button>
                                <button
                                  onClick={() => {
                                    const currentIndex = getSelectedPhotoIndex(r._id)
                                    const newIndex = r.receipts ? (currentIndex === r.receipts.length - 1 ? 0 : currentIndex + 1) : 0
                                    setSelectedPhoto(r._id, newIndex)
                                  }}
                                  className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                  aria-label="Next photo"
                                >
                                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M9 5l7 7-7 7"
                                    />
                                  </svg>
                                </button>
                                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-black/60 text-white text-xs px-2 py-1 rounded">
                                  {getSelectedPhotoIndex(r._id) + 1} / {r.receipts.length}
                                </div>
                              </>
                            )}


                            <button
                              onClick={() => {
                                setFullscreenReceiptId(r._id)
                                setFullscreenPhotoIndex(getSelectedPhotoIndex(r._id))
                              }}
                              className="absolute top-3 right-3 z-10 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                              aria-label="View fullscreen"
                            >
                              <FullscreenIcon />
                            </button>

                            <Img
                              // src={src || "/placeholder.svg"}
                              // src={`${import.meta.env.VITE_BACKEND_URL}/${r.receipts?.at(0)}` || "/placeholder.svg"}
                              src={`${import.meta.env.VITE_BACKEND_URL}/${r.receipts?.at(getSelectedPhotoIndex(r._id))}` || "/placeholder.svg"}
                              alt={`Receipt ${r._id} photo`}
                              // width={600}
                              // height={800}
                              // className="rounded-md border w-full h-full object-cover"
                              className="object-contain"
                              crossOrigin="anonymous"
                            />
                          </div>

                          {(r.receipts) && r.receipts.length > 1 && (
                            <div className="space-y-2">
                              <div className="text-xs text-muted-foreground">Click to view</div>
                              <div className="flex gap-2 overflow-x-auto pb-2">
                                {r.receipts.map((src, i) => (
                                  <button
                                    key={i}
                                    onClick={() => setSelectedPhoto(r._id, i)}
                                    className={`flex-shrink-0 w-16 h-20 rounded border-2 overflow-hidden transition-all ${getSelectedPhotoIndex(r._id) === i
                                      ? "border-blue-500 ring-2 ring-blue-200"
                                      : "border-muted hover:border-gray-400"
                                      }`}>
                                    <Img
                                      // src={src || "/placeholder.svg"}
                                      src={`${import.meta.env.VITE_BACKEND_URL}/${src}` || "/placeholder.svg"}
                                      alt={`Thumbnail ${i + 1}`}
                                      width={64}
                                      height={80}
                                      // className="rounded-md border w-full h-full object-cover"
                                      // className="object-contain"
                                      className="w-full h-full object-cover"
                                      crossOrigin="anonymous"
                                    />
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <div className="text-sm font-medium">Photos</div>
                          <div className="grid gap-2">
                            {r.receipts?.map((src, i) => (
                              <Img
                                key={i}
                                // src={src || "/placeholder.svg"}
                                src={`${import.meta.env.VITE_BACKEND_URL}/${src}` || "/placeholder.svg"}
                                alt={`Receipt ${r._id} photo ${i + 1}`}
                                // width={400}
                                // height={300}
                                className="rounded-md border w-full h-full object-cover"
                                crossOrigin="anonymous"
                              />
                            ))}
                          </div>
                        </div> */}

                        <div className="space-y-3">
                          <div className="text-sm font-medium">Receipt Summary</div>
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            <div className="text-muted-foreground">Store</div>
                            <div>{r.store_name}</div>
                            <div className="text-muted-foreground">Date</div>
                            <div>{new Date(r.created_at).toLocaleString()}</div>
                            <div className="text-muted-foreground">Total</div>
                            <div>{r.bill_amount}</div>
                            <div className="text-muted-foreground">Points</div>
                            <div>{r.reward_points}</div>
                          </div>

                          <Separator />

                          <div className="space-y-2">
                            <Label htmlFor={`store-${r._id}`}>Correct Store</Label>
                            <Input id={`store-${r._id}`} defaultValue={r.store_name} />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor={`total-${r._id}`}>Correct Total</Label>
                            <Input id={`total-${r._id}`} defaultValue={r.bill_amount} />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor={`remarks-${r._id}`}>Remarks</Label>
                            <Textarea
                              id={`remarks-${r._id}`}
                              value={remarks[r._id] || ""}
                              onChange={(e) => setRemarks((prev) => ({ ...prev, [r._id]: e.target.value }))}
                              placeholder="Multiple receipts detected / Invalid bill / etc."
                            />
                          </div>


                          <div className="space-y-2">
                            <Label>Flag Receipt</Label>
                            <Select
                              value={flaggedReceipts[r._id] || "none"}
                              onValueChange={(value) => setFlaggedReceipts((prev) => ({ ...prev, [r._id]: value }))}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select reason..." />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="none">No flag</SelectItem>
                                <SelectItem value="duplicate">Duplicate Receipt</SelectItem>
                                <SelectItem value="suspicious-user">Suspicious User</SelectItem>
                                <SelectItem value="invalid">Invalid Bill</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>



                          <div className="flex items-center gap-2">
                            <Badge variant="secondary">{r.store_name}</Badge>
                            <Badge variant="outline">{r.user_email}</Badge>
                          </div>
                        </div>
                      </div>


                      {r.auditLog && (
                        <>
                          <Separator />
                          <div className="space-y-3">
                            <div className="text-sm font-medium">Audit Log</div>
                            <div className="bg-muted p-3 rounded text-sm space-y-2">
                              <div className="grid grid-cols-2 gap-2">
                                <div className="text-muted-foreground">Reviewed By</div>
                                <div>{r.auditLog.reviewedBy}</div>
                                <div className="text-muted-foreground">Reviewed At</div>
                                <div>{r.auditLog.reviewedAt}</div>
                                <div className="text-muted-foreground">Time to Review</div>
                                <div>{r.auditLog.timeToReview}</div>
                                <div className="text-muted-foreground">Device</div>
                                <div>{r.auditLog.device}</div>
                                <div className="text-muted-foreground">IP Address</div>
                                <div className="font-mono">{r.auditLog.ipAddress}</div>
                                <div className="text-muted-foreground">Remarks</div>
                                <div>{r.auditLog.remarks}</div>
                              </div>
                            </div>
                          </div>
                        </>
                      )}




                      <DialogFooter className="gap-2">
                        {flaggedReceipts[r._id] && flaggedReceipts[r._id] !== "none" && (
                          <Button variant="destructive" onClick={() => console.log(`Escalated: ${r._id}`)}>
                            Escalate to Admin
                          </Button>
                        )}

                        <Button className="mr-8" variant="destructive" onClick={() => reject(r._id)}>
                          Reject
                        </Button>
                        <Button className="bg-green-700" onClick={() => approve(r._id)}>Approve & Credit Points</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>

                  <Button size="sm" onClick={() => approve(r._id)}>
                    Approve
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => reject(r._id)}>
                    Reject
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {fullscreenReceiptId && (
        <Dialog open={fullscreenReceiptId !== null} onOpenChange={() => setFullscreenReceiptId(null)}>
          <DialogContent className="max-w-screen-lg max-h-screen w-screen h-screen p-0 bg-black/95">
            <div className="relative w-full h-full flex items-center justify-center">
              {(() => {
                const receipt = rows.find((r) => r._id === fullscreenReceiptId)
                return receipt ? (
                  // receipt.receipts && <DisplaySelectedImageFullSize imageUrl={`${import.meta.env.VITE_BACKEND_URL}/${receipt.receipts[fullscreenPhotoIndex]}`} />
                  <>
                    {receipt.receipts && receipt.receipts.length > 1 && (
                      <>
                        <button
                          onClick={() => {
                            if (receipt.receipts) {
                              const newIndex =
                                fullscreenPhotoIndex === 0 ? receipt.receipts.length - 1 : fullscreenPhotoIndex - 1
                              setFullscreenPhotoIndex(newIndex)
                            }
                          }}
                          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all"
                          aria-label="Previous photo"
                        >
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                          </svg>
                        </button>
                        <button
                          onClick={() => {
                            if (receipt.receipts) {
                              const newIndex =
                                fullscreenPhotoIndex === receipt.receipts.length - 1 ? 0 : fullscreenPhotoIndex + 1
                              setFullscreenPhotoIndex(newIndex)
                            }
                          }}
                          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all"
                          aria-label="Next photo"
                        >
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/20 text-white text-sm px-3 py-2 rounded">
                          {fullscreenPhotoIndex + 1} / {receipt.receipts.length}
                        </div>
                      </>
                    )}
                    {receipt.receipts && (
                      <Img
                        src={`${import.meta.env.VITE_BACKEND_URL}/${receipt.receipts[fullscreenPhotoIndex]}` || "/placeholder.svg"}
                        alt={`Fullscreen receipt ${receipt._id}`}
                        // width={1920}
                        // height={1080}
                        className="object-contain w-full h-full"
                        crossOrigin="anonymous"
                      />
                    )}
                  </>
                ) : null
              })()}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div >
  )
}

type DisplaySelectedImageFullSizeProps = {
  imageUrl: string;
  selectedImageIndex?: number;
  totalImagesCount?: number;
}

function DisplaySelectedImageFullSize({ imageUrl, selectedImageIndex, totalImagesCount }: DisplaySelectedImageFullSizeProps) {
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
      <div className="relative max-w-full max-h-full">
        <img
          // src={`data:image/jpeg;base64,${imageUrl}` || "/placeholder.svg"}
          src={`${imageUrl}` || "/placeholder.svg"}
          // alt={`Receipt ${selectedImageIndex + 1} - Full View`}
          // className="max-w-full max-h-full object-contain rounded-lg"
          className="max-h-svh object-contain rounded-lg"
        />
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
          {/* {selectedImageIndex + 1} of {totalImagesCount} */}
        </div>
      </div>
    </div>
  )
}



// import { useMemo, useState } from "react"
// // import Image from "next/image"
// import { Img } from "react-image";
// import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"
// import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Textarea } from "@/components/ui/textarea"
// import { Separator } from "@/components/ui/separator"

// type Receipt = {
//   id: string
//   user: string
//   merchant: string
//   amount: number
//   date: string
//   status: "pending" | "approved" | "rejected"
//   ocr: { store: string; date: string; total: number }
//   photos: string[]
// }

// const DATA: Receipt[] = [
//   {
//     id: "r_1001",
//     user: "Aanya Kapoor",
//     merchant: "Cafe Bloom",
//     amount: 540,
//     date: "2025-10-03",
//     status: "pending",
//     ocr: { store: "Cafe Bloom", date: "2025-10-03", total: 540 },
//     photos: ["/receipt-photo-1.jpg", "/receipt-photo-2.jpg"],
//   },
//   {
//     id: "r_1002",
//     user: "Rohit Patel",
//     merchant: "Urban Mart",
//     amount: 2999,
//     date: "2025-10-04",
//     status: "pending",
//     ocr: { store: "Urban Mart", date: "2025-10-04", total: 2999 },
//     photos: ["/receipt-photo-1.jpg"],
//   },
//   {
//     id: "r_1003",
//     user: "Meera Shah",
//     merchant: "FitHub",
//     amount: 799,
//     date: "2025-10-05",
//     status: "approved",
//     ocr: { store: "FitHub", date: "2025-10-05", total: 799 },
//     photos: ["/receipt-photo-1.jpg"],
//   },
// ]

// export function ReceiptReviewTable({ status }: { status: Receipt["status"] }) {
//   const [rows, setRows] = useState<Receipt[]>(DATA)
//   const [remarks, setRemarks] = useState<Record<string, string>>({})

//   const filtered = useMemo(() => rows.filter((r) => r.status === status), [rows, status])

//   function approve(id: string) {
//     setRows((prev) => prev.map((r) => (r._id === id ? { ...r, status: "approved" } : r)))
//   }

//   function reject(id: string) {
//     setRows((prev) => prev.map((r) => (r._id === id ? { ...r, status: "rejected" } : r)))
//   }

//   return (
//     <div className="space-y-4">
//       <Table>
//         <TableHeader>
//           <TableRow>
//             <TableHead>ID</TableHead>
//             <TableHead>User</TableHead>
//             <TableHead>Merchant</TableHead>
//             <TableHead className="text-right">Amount</TableHead>
//             <TableHead>Date</TableHead>
//             <TableHead className="text-right">Actions</TableHead>
//           </TableRow>
//         </TableHeader>
//         <TableBody>
//           {filtered.map((r) => (
//             <TableRow key={r._id}>
//               <TableCell className="font-mono">{r._id}</TableCell>
//               <TableCell>{r.user}</TableCell>
//               <TableCell>{r.merchant}</TableCell>
//               <TableCell className="text-right">{r.amount}</TableCell>
//               <TableCell>{r.date}</TableCell>
//               <TableCell className="text-right">
//                 <div className="flex justify-end gap-2">
//                   <Dialog>
//                     <DialogTrigger asChild>
//                       <Button size="sm" variant="outline">
//                         View
//                       </Button>
//                     </DialogTrigger>
//                     <DialogContent className="max-w-7xl h-full">
//                       <DialogHeader>
//                         <DialogTitle>Receipt {r._id}</DialogTitle>
//                       </DialogHeader>

//                       <div className="grid gap-4 md:grid-cols-2">
//                         <div className="space-y-2">
//                           <div className="text-sm font-medium">Photos</div>
//                           <div className="grid grid-cols-2 gap-2">
//                             {r.photos.map((src, i) => (
//                               <Img
//                                 key={i}
//                                 src={src || "/placeholder.svg"}
//                                 alt={`Receipt ${r._id} photo ${i + 1}`}
//                                 width={400}
//                                 height={300}
//                                 className="rounded-md border"
//                                 crossOrigin="anonymous"
//                               />
//                             ))}
//                           </div>
//                         </div>

//                         <div className="space-y-3">
//                           <div className="text-sm font-medium">OCR Summary</div>
//                           <div className="grid grid-cols-2 gap-2 text-sm">
//                             <div className="text-muted-foreground">Store</div>
//                             <div>{r.ocr.store}</div>
//                             <div className="text-muted-foreground">Date</div>
//                             <div>{r.ocr.date}</div>
//                             <div className="text-muted-foreground">Total</div>
//                             <div>{r.ocr.total}</div>
//                           </div>

//                           <Separator />

//                           <div className="space-y-2">
//                             <Label htmlFor={`store-${r._id}`}>Correct Store</Label>
//                             <Input id={`store-${r._id}`} defaultValue={r.ocr.store} />
//                           </div>
//                           <div className="space-y-2">
//                             <Label htmlFor={`total-${r._id}`}>Correct Total</Label>
//                             <Input id={`total-${r._id}`} defaultValue={r.ocr.total} />
//                           </div>

//                           <div className="space-y-2">
//                             <Label htmlFor={`remarks-${r._id}`}>Remarks</Label>
//                             <Textarea
//                               id={`remarks-${r._id}`}
//                               value={remarks[r._id] || ""}
//                               onChange={(e) => setRemarks((prev) => ({ ...prev, [r._id]: e.target.value }))}
//                               placeholder="Multiple receipts detected / Invalid bill / etc."
//                             />
//                           </div>

//                           <div className="flex items-center gap-2">
//                             <Badge variant="secondary">{r.merchant}</Badge>
//                             <Badge variant="outline">{r.user}</Badge>
//                           </div>
//                         </div>
//                       </div>

//                       <DialogFooter className="gap-2">
//                         <Button variant="destructive" onClick={() => reject(r._id)}>
//                           Reject
//                         </Button>
//                         <Button onClick={() => approve(r._id)}>Approve & Credit Points</Button>
//                       </DialogFooter>
//                     </DialogContent>
//                   </Dialog>
//                   <Button size="sm" onClick={() => approve(r._id)}>
//                     Approve
//                   </Button>
//                   <Button size="sm" variant="outline" onClick={() => reject(r._id)}>
//                     Reject
//                   </Button>
//                 </div>
//               </TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//     </div>
//   )
// }
