import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

const AUTOMATED_ALERTS = [
    { id: "a_01", type: "Rejection Pattern", message: "Three receipts rejected in last 1 hour", time: "2 mins ago", severity: "high" },
    { id: "a_02", type: "Image Anomaly", message: "Receipt suspected of modification", time: "15 mins ago", severity: "high" },
    { id: "a_03", type: "Device Fraud", message: "Multiple accounts on same device ID (iPhone-X123)", time: "34 mins ago", severity: "medium" },
    { id: "a_04", type: "Volume Spike", message: "User scanned 12 receipts in 30 minutes", time: "1 hour ago", severity: "medium" },
]

export default function FraudsAlerts() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    Automated Alerts
                </CardTitle>
                <CardDescription>Real-time fraud detection system alerts</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-3">
                    {AUTOMATED_ALERTS.map((alert) => (
                        <div
                            key={alert.id}
                            className={`flex items-start gap-3 p-3 rounded-lg border ${alert.severity === "high" ? "bg-red-50 border-red-200" : "bg-yellow-50 border-yellow-200"
                                }`}
                        >
                            <AlertCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${alert.severity === "high" ? "text-red-600" : "text-yellow-600"}`} />
                            <div className="flex-1 min-w-0">
                                <p className="font-medium text-sm">{alert.type}</p>
                                <p className="text-sm text-muted-foreground">{alert.message}</p>
                            </div>
                            <span className="text-xs text-muted-foreground whitespace-nowrap">{alert.time}</span>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}