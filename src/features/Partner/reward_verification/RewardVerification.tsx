import { QrCode, Loader2, TriangleAlert } from "lucide-react"
import { QRScanner } from "@/components/ui_custom/qr-scanner"
import useRewardVerification from "./hooks/useRewardVerification"
// import RewardRedeemStatus from "./components/RewardRedeemStatus"
import { Dispatch, SetStateAction } from "react"

export function RewardVerification() {
  const { isScanning, setIsScanning, scanResponse, isProcessing, handleScanSuccess,
    handleReset } = useRewardVerification()

  if (isScanning) {
    return <QRScanner onSuccess={handleScanSuccess} onClose={() => setIsScanning(false)} />
  }

  return (
    <ComponentWrapper>
      {scanResponse ?
        scanResponse.status === "success" ?
          <VerificationSuccess scanResponse={scanResponse} handleReset={handleReset} /> :
          scanResponse.status === "failed" ?
            <VerificationFailed scanResponse={scanResponse} handleReset={handleReset} /> :
            <VerificationServerError />
        :
        <ScanQRCode isProcessing={isProcessing} setIsScanning={setIsScanning} />
      }
    </ComponentWrapper>
  )
}

function ComponentWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full max-w-md">
      {/* Main Card */}
      <div className="bg-card border border-border rounded-2xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-primary/80 px-3 py-4">
          <div className="flex items-center justify-center gap-3 mb-2">
            <h2 className="text-xl font-bold text-primary-foreground">Verify Loyalty Points</h2>
          </div>
          {/* <p className="text-primary-foreground/80 text-sm">Verify the loyalty points redemption</p> */}
        </div>
        {/* Content */}
        <div className="p-4">
          {children}
        </div >
      </div >
    </div >
  )
}

function ScanQRCode({ isProcessing, setIsScanning }: { isProcessing: boolean, setIsScanning: Dispatch<SetStateAction<boolean>> }) {
  return (
    <>
      <div className="space-y-4 cursor-pointer" onClick={() => setIsScanning(true)}>
        <div className="bg-muted/50 rounded-lg p-2 flex flex-col items-center justify-center">
          {
            isProcessing ? <VerificationProcessing /> : <VerificationPlaceholder />
          }
        </div >
      </div >
    </>
  )
}

function VerificationSuccess({ scanResponse, handleReset }: { scanResponse: ReturnType<typeof useRewardVerification>["scanResponse"], handleReset: () => void }) {
  return (
    <div className="space-y-4">
      <div className="bg-green-50 border border-green-200 rounded-lg p-2 text-center">
        <div className="text-4xl mb-2">✓</div>
        <p className="text-green-700 font-medium text-lg mb-1">QR code verified</p>
        <p className="text-green-900 font-bold text-lg mb-3">{scanResponse?.reward}</p>
        <p className="text-xs text-green-600 break-all font-mono">{scanResponse?.message}</p>
      </div>
      <button
        onClick={handleReset}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg transition-colors"
      >
        Scan Another Code
      </button>
    </div>
  )
}

function VerificationFailed({ scanResponse, handleReset }: { scanResponse: ReturnType<typeof useRewardVerification>["scanResponse"], handleReset: () => void }) {
  return (
    <div className="space-y-4">
      <div className="bg-red-50 border border-red-200 rounded-lg p-2 text-center">
        <div className="text-4xl mb-2 justify-items-center"><TriangleAlert size={40} color="red" /></div>
        <p className="text-red-700 font-medium text-lg mb-1">QR code verification failure</p>
        <p className="text-red-700 font-bold text-lg mb-3">{scanResponse?.reward}</p>
        <p className="text-xs text-red-600 break-all font-mono">{scanResponse?.message}</p>
      </div>
      <button
        onClick={handleReset}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg transition-colors"
      >
        Scan Another Code
      </button>
    </div>
  )
}

function VerificationServerError() {
  return (
    <div className="space-y-4 cursor-pointer">
      <div className="bg-red-500 rounded-lg p-2 flex flex-col items-center justify-center">
        <div className="bg-primary/10 p-4 rounded-full mb-4">
          ERROR
        </div>
        <p className="text-foreground/70 text-center text-sm mb-6">
          something went wrong : server error
        </p>
      </div>
    </div>
  )
}

function VerificationProcessing() {
  return (
    <>
      <div className="p-4 rounded-full mb-4">
        <Loader2 className="w-5 h-5 animate-spin" />
      </div>
      <p className="text-foreground/70 text-center text-sm mb-6">
        Processing...
      </p>
    </>
  )
}

function VerificationPlaceholder() {
  return (
    <>
      <div className="bg-primary/10 p-4 rounded-full mb-4">
        <QrCode className="w-12 h-12 text-primary" />
      </div>
      <p className="text-foreground/70 text-center text-sm mb-6">
        Tap here to scan a QR code and verify the loyalty points redemption
      </p>
    </>
  )
}