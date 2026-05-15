"use client"

import { useState } from "react"
import { QRCodeSVG } from "qrcode.react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Download } from "lucide-react"

export default function QRCodeGenerator() {
  const [input, setInput] = useState("https://example.com")

  const downloadQRCode = () => {
    const qrElement = document.querySelector("svg")
    if (qrElement) {
      const svgData = new XMLSerializer().serializeToString(qrElement)
      const canvas = document.createElement("canvas")
      const ctx = canvas.getContext("2d")
      const img = new Image()

      img.onload = () => {
        canvas.width = img.width
        canvas.height = img.height
        ctx?.drawImage(img, 0, 0)
        const link = document.createElement("a")
        link.href = canvas.toDataURL("image/png")
        link.download = "qrcode.png"
        link.click()
      }

      img.src = "data:image/svg+xml;base64," + btoa(svgData)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-secondary flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-center mb-2 text-foreground">QR Code Generator</h1>
          <p className="text-center text-muted-foreground mb-6">Enter any text or URL to generate a QR code</p>

          <div className="space-y-6">
            {/* Input Section */}
            <div className="space-y-2">
              <label htmlFor="qr-input" className="text-sm font-medium text-foreground">
                Text or URL
              </label>
              <Input
                id="qr-input"
                type="text"
                placeholder="Enter text or URL..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="w-full"
              />
            </div>

            {/* QR Code Display */}
            <div className="flex justify-center p-6 bg-white rounded-lg border border-border">
              {input && (
                <QRCodeSVG value={input} size={256} level="H" marginSize={4} fgColor="#000000" bgColor="#ffffff" />
              )}
            </div>

            {/* Download Button */}
            <Button onClick={downloadQRCode} disabled={!input} className="w-full gap-2">
              <Download className="w-4 h-4" />
              Download QR Code
            </Button>

            {/* Info Text */}
            <p className="text-xs text-center text-muted-foreground">The QR code updates in real-time as you type</p>
          </div>
        </div>
      </Card>
    </main>
  )
}
