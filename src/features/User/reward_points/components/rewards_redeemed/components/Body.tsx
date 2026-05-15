import { Button } from "@/components/ui/button"
import { Dispatch, SetStateAction } from "react";

interface Props {
    isLoading: boolean;
    error: boolean;
    filteredSorted: any;
    setShowQR: Dispatch<SetStateAction<string>>;
}

export const Body = (props: Props) => {
    return (
        <div className="flex-1 overflow-auto">
            {props.isLoading ? (
                <div className="flex h-full items-center justify-center">
                    <div className="text-muted-foreground">Loading...</div>
                </div>
            ) : props.error ? (
                <div className="flex h-full items-center justify-center px-6 text-center text-destructive">
                    Failed to load rewards. Please try again.
                </div>
            ) : props.filteredSorted.length === 0 ? (
                <div className="flex h-full items-center justify-center px-6 text-center text-muted-foreground">
                    No redeemed rewards found.
                </div>
            ) : (
                <>
                    {/* Mobile app-style list view */}
                    <div className="block md:hidden">
                        <ul className="divide-y divide-border">
                            {props.filteredSorted.map((r: any, i: any) => (
                                <li key={i} className="px-4 py-3">
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <div className="text-sm font-medium text-pretty">{r.title}</div>
                                            <div className="text-muted-foreground mt-0.5 text-xs">
                                                Redeemed at: {new Date(r.created_at).toLocaleString()}
                                            </div>
                                            {
                                                r.claimed_at &&
                                                <div className="text-muted-foreground mt-0.5 text-xs">
                                                    Claimed at: {new Date(r.claimed_at).toLocaleString()}
                                                </div>
                                            }
                                        </div>
                                        <div className="shrink-0 text-right">
                                            {/* <Badge variant="secondary" className="text-xs">
                                                {r.category}
                                            </Badge> */}
                                            {r.claimed_at ?
                                                <Button variant="ghost" size="sm">
                                                    Claimed
                                                </Button> :
                                                <Button variant="default" size="sm" onClick={() => { props.setShowQR(r.verification_code) }}>
                                                    View
                                                </Button>}

                                            <div className="mt-1 text-sm font-semibold">{r.points_spent} pts</div>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Desktop table */}
                    <div className="hidden md:block px-4 py-4 md:px-6">
                        <div className="w-full overflow-auto">
                            <table className="w-full min-w-[640px] table-auto border-collapse">
                                <thead>
                                    <tr className="text-left text-sm text-muted-foreground">
                                        <th className="border-b border-border px-3 py-2 font-medium">Title</th>
                                        <th className="border-b border-border px-3 py-2 font-medium">Points</th>
                                        <th className="border-b border-border px-3 py-2 font-medium">Redeemed At</th>
                                        <th className="border-b border-border px-3 py-2 font-medium">Claimed At</th>
                                        <th className="border-b border-border px-3 py-2 font-medium"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {props.filteredSorted.map((r: any, i: any) => (
                                        <tr key={i} className="text-sm">
                                            <td className="border-b border-border px-3 py-3">
                                                <div className="font-medium">{r.title}</div>
                                            </td>
                                            <td className="border-b border-border px-3 py-3">{r.points_spent}</td>
                                            <td className="border-b border-border px-3 py-3">{new Date(r.created_at).toLocaleString()}</td>
                                            <td className="border-b border-border px-3 py-3">{
                                                r.claimed_at ? new Date(r.claimed_at).toLocaleString() : 'NA'
                                            }</td>
                                            <td className="border-b border-border px-3 py-3">
                                                {
                                                    r.claimed_at ?
                                                        <Button variant="ghost" size="sm">
                                                            Claimed
                                                        </Button> :
                                                        <Button variant="default" size="sm" onClick={() => { props.setShowQR(r.verification_code) }}>
                                                            View
                                                        </Button>
                                                }
                                            </td>
                                        </tr>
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