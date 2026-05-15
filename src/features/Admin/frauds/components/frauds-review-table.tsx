import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import useFetchFraudsQueue from "../hooks/useFetchFraudsQueue"
import { FLAG_from_DB, FRAUD_STATUS } from "../types/flags"

type PropsType = {
    setSelectedFlag: React.Dispatch<React.SetStateAction<FLAG_from_DB | null>>
    flagStatus: FRAUD_STATUS
}

export default function FraudsReviewTable({ setSelectedFlag, flagStatus }: PropsType) {
    const { fraudsQueue } = useFetchFraudsQueue(flagStatus)

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Flag ID</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead className="text-right">Receipts Review Status</TableHead>
                    <TableHead className="text-right">Resolution Status</TableHead>
                    {/* <TableHead>Risk Score</TableHead> */}
                    {/* <TableHead className="text-right">Status</TableHead> */}
                    <TableHead className="text-right">Actions - {flagStatus}</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {fraudsQueue.map((f) => (
                    <TableRow key={f._id}>
                        <TableCell className="font-mono text-xs">{f._id.slice(-5)}</TableCell>
                        <TableCell>{f.user_email}</TableCell>
                        <TableCell>{f.flag}</TableCell>
                        <TableCell className="text-right">{f.review_decision}</TableCell>
                        <TableCell className="text-right">{f.status}</TableCell>
                        {/* <TableCell>
                                        <Badge
                                            variant={f.riskScore === "high" ? "destructive" : "secondary"}
                                            className={f.riskScore === "medium" ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-100" : ""}
                                        >
                                            {f.riskScore.charAt(0).toUpperCase() + f.riskScore.slice(1)}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        {f.status === "open" ? <Badge variant="destructive">Open</Badge> : <Badge>Investigating</Badge>}
                                    </TableCell> */}
                        <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                                <Button size="sm" variant="outline" onClick={() => setSelectedFlag(f)}>
                                    View Details
                                </Button>
                                {/* <Button size="sm" variant="outline">
                                                Escalate
                                            </Button>
                                            <Button size="sm">Resolve</Button> */}
                            </div>
                        </TableCell>
                    </TableRow>

                    /**
                     * BELOW WAS THE CODE GIVEN BY V0.DEV
                     */
                    // <TableRow key={f.id}>
                    //     <TableCell className="font-mono text-xs">{f.id}</TableCell>
                    //     <TableCell>{f.user}</TableCell>
                    //     <TableCell>{f.reason}</TableCell>
                    //     <TableCell className="text-right">{f.receipts}</TableCell>
                    //     <TableCell>
                    //         <Badge
                    //             variant={f.riskScore === "high" ? "destructive" : "secondary"}
                    //             className={f.riskScore === "medium" ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-100" : ""}
                    //         >
                    //             {f.riskScore.charAt(0).toUpperCase() + f.riskScore.slice(1)}
                    //         </Badge>
                    //     </TableCell>
                    //     <TableCell className="text-right">
                    //         {f.status === "open" ? <Badge variant="destructive">Open</Badge> : <Badge>Investigating</Badge>}
                    //     </TableCell>
                    //     <TableCell className="text-right">
                    //         <div className="flex justify-end gap-2">
                    //             <Button size="sm" variant="outline" onClick={() => setSelectedFlag(f)}>
                    //                 View Details
                    //             </Button>
                    //             <Button size="sm" variant="outline">
                    //                 Escalate
                    //             </Button>
                    //             <Button size="sm">Resolve</Button>
                    //         </div>
                    //     </TableCell>
                    // </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}