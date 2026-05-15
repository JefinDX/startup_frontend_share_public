import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RecentTransactionsViewAll } from "./RecentTransactionsViewAll";
import RecentTransactionsEachItem from "./components/RecentTransactionsEachItem";

interface Props {
    userTransactions: any[]
}

export default function RecentTransactions({ userTransactions }: Props) {
    // const { userTransactions } = useFetchRecentTransactions()
    const [open, setOpen] = useState(false)
    // const [open2, setOpen2] = useState(false)

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="text-lg">Recent Transactions</CardTitle>
                        <CardDescription>Your latest point earnings</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => {
                        setOpen(true)
                        // setOpen2(true)
                    }}>
                        View All
                    </Button>
                    <RecentTransactionsViewAll open={open} onOpenChange={setOpen} />
                    {/* {open2 && <RecentTransactionsViewAll open={open} onOpenChange={setOpen} />} */}
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                {userTransactions.length === 0 ? (
                    <div className="flex h-full items-center justify-center px-6 text-center text-muted-foreground">
                        No recent transactions.
                    </div>
                ) : (
                    userTransactions.map((transaction: any, index: number) => (
                        <RecentTransactionsEachItem
                            key={index}
                            transaction={transaction}
                        />))
                )}
            </CardContent>
        </Card>
    )
}