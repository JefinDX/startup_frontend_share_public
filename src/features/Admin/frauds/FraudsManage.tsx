import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { useState } from "react"
import { FLAG_from_DB, FRAUD_STATUS } from "./types/flags"
// import useFetchFraudsQueue from "./hooks/useFetchFraudsQueue"
import DialogCloseButton_custom from "@/components/ui_custom/DialogCloseButton"
import useUpdateFraudStatus from "./hooks/useUpdateFraudStatus"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import FraudsReviewTable from "./components/frauds-review-table"

export default function FraudsManage() {
    // const { fraudsQueue } = useFetchFraudsQueue()
    const { updateFraudStatus } = useUpdateFraudStatus()

    const [selectedFlag, setSelectedFlag] = useState<FLAG_from_DB | null>(null)
    const [tab, setTab] = useState<FRAUD_STATUS>("open")

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Fraud Queue</CardTitle>
                    <CardDescription>Review suspicious users or receipts and escalate to Admin.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">

                    <Tabs value={tab} onValueChange={(tab) => setTab(tab as FRAUD_STATUS)}>
                        <TabsList>
                            <TabsTrigger value="open">Open</TabsTrigger>
                            <TabsTrigger value="deffered">Deffered</TabsTrigger>
                            <TabsTrigger value="closed">Closed</TabsTrigger>
                        </TabsList>
                        <TabsContent value="open">
                            <FraudsReviewTable setSelectedFlag={setSelectedFlag} flagStatus={tab} />
                        </TabsContent>
                        <TabsContent value="deffered">
                            <FraudsReviewTable setSelectedFlag={setSelectedFlag} flagStatus={tab} />
                        </TabsContent>
                        <TabsContent value="closed">
                            <FraudsReviewTable setSelectedFlag={setSelectedFlag} flagStatus={tab} />
                        </TabsContent>
                    </Tabs>

                </CardContent>
            </Card>

            <Dialog open={!!selectedFlag} onOpenChange={() => setSelectedFlag(null)}>
                <DialogContent className="max-w-md [&>button:last-child]:hidden">
                    <DialogHeader>
                        <DialogTitle>
                            {selectedFlag?.user_email}
                            <DialogCloseButton_custom />
                        </DialogTitle>
                        <DialogDescription>Fraud Flag {selectedFlag?._id}</DialogDescription>
                    </DialogHeader>
                    {selectedFlag && (
                        <div className="space-y-4">
                            <div>
                                <p className="text-sm font-medium mb-2">Reason</p>
                                <p className="text-sm text-muted-foreground">{selectedFlag.flag}</p>
                            </div>
                            {/* <div>
                                <p className="text-sm font-medium mb-2">Risk Score</p>
                                <Badge variant={selectedFlag.riskScore === "high" ? "destructive" : "secondary"}>
                                    {selectedFlag.riskScore.charAt(0).toUpperCase() + selectedFlag.riskScore.slice(1)}
                                </Badge>
                            </div> */}
                            {/* <div>
                                <p className="text-sm font-medium mb-2">Suspicious Indicators</p>
                                <ul className="space-y-2">
                                    {selectedFlag.indicators.map((indicator, idx) => (
                                        <li key={idx} className="flex gap-2 text-sm text-muted-foreground">
                                            <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                            {indicator}
                                        </li>
                                    ))}
                                </ul>
                            </div> */}
                            <div className="flex gap-2 pt-4">
                                <Button variant="outline" className="flex-1" onClick={() => {
                                    updateFraudStatus(selectedFlag._id, "closed")
                                    setSelectedFlag(null)
                                }}>
                                    Close Case
                                </Button>
                                <Button variant="outline" className="flex-1" onClick={() => {
                                    updateFraudStatus(selectedFlag._id, "deffered")
                                    setSelectedFlag(null)
                                }}>
                                    Deffer Case
                                </Button>
                                {/* <Button variant="outline" className="flex-1" onClick={() => setSelectedFlag(null)}>
                                    Suspend User
                                </Button> */}
                                {/* <Button className="flex-1">Escalate to Admin</Button> */}
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>

            {/* BELOW IS THE ORIGINAL FROM V0 */}
            {/* <Dialog open={!!selectedFlag} onOpenChange={() => setSelectedFlag(null)}>
                <DialogContent className="max-w-md">
                    <DialogHeader>
                        <DialogTitle>{selectedFlag?.user}</DialogTitle>
                        <DialogDescription>Fraud Flag {selectedFlag?.id}</DialogDescription>
                    </DialogHeader>
                    {selectedFlag && (
                        <div className="space-y-4">
                            <div>
                                <p className="text-sm font-medium mb-2">Reason</p>
                                <p className="text-sm text-muted-foreground">{selectedFlag.reason}</p>
                            </div>
                            <div>
                                <p className="text-sm font-medium mb-2">Risk Score</p>
                                <Badge variant={selectedFlag.riskScore === "high" ? "destructive" : "secondary"}>
                                    {selectedFlag.riskScore.charAt(0).toUpperCase() + selectedFlag.riskScore.slice(1)}
                                </Badge>
                            </div>
                            <div>
                                <p className="text-sm font-medium mb-2">Suspicious Indicators</p>
                                <ul className="space-y-2">
                                    {selectedFlag.indicators.map((indicator, idx) => (
                                        <li key={idx} className="flex gap-2 text-sm text-muted-foreground">
                                            <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                            {indicator}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="flex gap-2 pt-4">
                                <Button variant="outline" className="flex-1" onClick={() => setSelectedFlag(null)}>
                                    Close
                                </Button>
                                <Button className="flex-1">Escalate to Admin</Button>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog> */}
        </>
    )
}