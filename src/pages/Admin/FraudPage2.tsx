import FraudsManage from "@/features/Admin/frauds/FraudsManage"

export default function FraudPage() {
    return (
        <div className="space-y-4">
            <FraudsManage />
        </div>
    )
}

// // import { useState } from "react"
// // import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// // import { Button } from "@/components/ui/button"
// // import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// // import { Badge } from "@/components/ui/badge"
// // import {
// //     Dialog,
// //     DialogContent,
// //     DialogDescription,
// //     DialogHeader,
// //     DialogTitle,
// // } from "@/components/ui/dialog"
// // import { AlertCircle, CheckCircle2, TrendingUp } from 'lucide-react'
// // import FraudsDashboard from "@/features/Admin/frauds_manage/components/frauds-dashboard"
// // import FraudsAlerts from "@/features/Admin/frauds_manage/components/frauds-alerts"
// import FraudsManage from "@/features/Admin/frauds/FraudsManage"

// // const RISK_SCORES = [
// //     { label: "High Risk", count: 3, color: "bg-red-100 text-red-700" },
// //     { label: "Medium Risk", count: 8, color: "bg-yellow-100 text-yellow-700" },
// //     { label: "Low Risk", count: 15, color: "bg-green-100 text-green-700" },
// // ]

// export default function FraudPage() {
//     return (
//         <div className="space-y-4">
//             {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 {RISK_SCORES.map((score) => (
//                     <FraudsDashboard score={score} />
//                 ))}
//             </div> */}

//             {/* <FraudsAlerts /> */}

//             <FraudsManage />
//         </div>
//     )
// }
