import { Badge } from "@/components/ui/badge"
import { UserReceiptTransactionsType } from "@/types/types";

interface Props {
    recentTransactions: UserReceiptTransactionsType[];
}

export const Body = (props: Props) => {
    let isLoading = false
    let error = false

    return (
        <div className="flex-1 overflow-y-auto">
            {isLoading ? (
                <div className="flex h-full items-center justify-center">
                    <div className="text-muted-foreground">Loading…</div>
                </div>
            ) : error ? (
                <div className="flex h-full items-center justify-center px-6 text-center text-destructive">
                    Failed to load recent transactions. Please try again.
                </div>
            ) : props.recentTransactions.length === 0 ? (
                <div className="flex h-full items-center justify-center px-6 text-center text-muted-foreground">
                    No pending items for verification.
                </div>
            ) : (
                <>
                    {/* Mobile app-style list view */}
                    <div className="block md:hidden">
                        <ul className="divide-y divide-border">
                            {props.recentTransactions.map((r, i: any) => (
                                r.review_status === 'pending' &&
                                (
                                    <li key={i} className="px-4 py-3">
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="min-w-0">

                                                <Badge variant="secondary" className="text-xs pl-0">
                                                    {r.store_name}
                                                </Badge>

                                                {/* <div className="text-sm font-medium text-pretty">
                                                    Review Status: {r.review_status}
                                                </div> */}
                                                {/* <div className="text-muted-foreground mt-0.5 text-xs w-[150%]">
                                                    Message: {r.message_to_user}
                                                </div> */}
                                                <div className="text-muted-foreground mt-0.5 text-xs w-[150%]">
                                                    Bill Amount: {r.bill_amount}
                                                </div>
                                                <div className="text-muted-foreground mt-0.5 text-xs">
                                                    Submitted at: {new Date(r.created_at).toLocaleString()}
                                                </div>
                                            </div>
                                            <div className="shrink-0 text-right">

                                                {/* <div className="text-sm font-medium text-pretty">
                                                    Processing:<Badge variant="secondary" className="text-xs">
                                                        {r.processing_status}
                                                    </Badge>
                                                </div> */}

                                                {
                                                    r.review_status === "pending" ?
                                                        (<div className="font-semibold  text-yellow-600">{r.reward_points} pts</div>) :
                                                        r.review_status === "approved" ?
                                                            (<div className="font-semibold  text-green-600 dark:text-green-400">{r.reward_points} pts</div>) :
                                                            (<div className="font-semibold  text-red-600">{r.reward_points || 0} pts
                                                            </div>)
                                                }

                                                {/* <div className="mt-1 text-sm font-semibold">{r.reward_points || 0} pts</div> */}
                                            </div>
                                        </div>
                                    </li>
                                )
                            ))}
                        </ul>
                    </div>

                    {/* Desktop table */}
                    <div className="hidden md:block px-4 py-4 md:px-6">
                        <div className="w-full overflow-x-auto">
                            <table className="w-full min-w-[640px] table-auto border-collapse">
                                <thead>
                                    <tr className="text-left text-sm text-muted-foreground">
                                        <th className="border-b border-border px-3 py-2 font-medium">Review Status</th>
                                        <th className="border-b border-border px-3 py-2 font-medium">Processing Status</th>
                                        <th className="border-b border-border px-3 py-2 font-medium">Message</th>
                                        <th className="border-b border-border px-3 py-2 font-medium">Store Name</th>
                                        <th className="border-b border-border px-3 py-2 font-medium">Bill Amount</th>
                                        <th className="border-b border-border px-3 py-2 font-medium">Points Credited</th>
                                        <th className="border-b border-border px-3 py-2 font-medium">Submitted At</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {props.recentTransactions.map((r: any, i: any) => (
                                        r.review_status === 'pending' &&
                                        (<tr key={i} className="text-sm">
                                            <td className="border-b border-border px-3 py-3">
                                                <div className="font-medium">{r.review_status}</div>
                                            </td>
                                            <td className="border-b border-border px-3 py-3">{r.processing_status}</td>
                                            <td className="border-b border-border px-3 py-3">{r.message_to_user}</td>
                                            <td className="border-b border-border px-3 py-3">{r.store_name}</td>
                                            <td className="border-b border-border px-3 py-3">{r.bill_amount}</td>
                                            <td className="border-b border-border px-3 py-3">{r.reward_points}</td>
                                            <td className="border-b border-border px-3 py-3">{new Date(r.created_at).toLocaleString()}</td>
                                        </tr>)
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}