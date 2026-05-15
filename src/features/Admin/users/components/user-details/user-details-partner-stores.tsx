import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { PartnerStoreDetails } from "../../types/usersTypes"
import PointsEarnHistory from "./ui/points-earn-history"
import PointsRedeemHistory from "./ui/points-redeem-history"

interface MerchantUsersProps {
    userPartnerStoreDetails: PartnerStoreDetails[]
    // partnerName: string
}

export default function UserDetailsPartnerStores({ userPartnerStoreDetails }: MerchantUsersProps) {
    const [query, setQuery] = useState("")
    //   const [customers, setCustomers] = useState<Customer[] | null>([])
    // const [selectedCustomer, setSelectedCustomer] = useState<UserDetailPerStoreType | null>(null)
    const [selectedCustomer, setSelectedCustomer] = useState<PartnerStoreDetails | null>(null)

    // const filtered = userData?.filter(
    //     (c) => c.store_name?.toLowerCase().includes(query.toLowerCase()) || c.store_name.toLowerCase().includes(query.toLowerCase()),
    // )

    const filtered = userPartnerStoreDetails.filter(
        (c) => c.store_name?.toLowerCase().includes(query.toLowerCase()) || c.store_name.toLowerCase().includes(query.toLowerCase()),
    )

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Customers & Transactions - {filtered[0]?.user_email}</CardTitle>
                    <CardDescription>View all customers and their receipt history</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or email..." />
                    <Separator />
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Partner Store</TableHead>
                                <TableHead className="text-right">Receipts</TableHead>
                                <TableHead className="text-right">Points Earned</TableHead>
                                <TableHead className="text-right">Total Spend</TableHead>
                                <TableHead className="text-right">Last Receipt At</TableHead>
                                {/* <TableHead>Status</TableHead> */}
                                {/* <TableHead className="text-right">Actions</TableHead> */}
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filtered?.map((customer) => (
                                <TableRow key={customer._id} onClick={() => setSelectedCustomer(customer)}>
                                    <TableCell className="font-medium">{customer.store_name}</TableCell>
                                    <TableCell className="text-right">{customer.receipts_count}</TableCell>
                                    <TableCell className="text-right">{customer.points_earned}</TableCell>
                                    <TableCell className="text-right">{customer.total_spend}</TableCell>
                                    <TableCell className="text-right">{new Date(customer.last_receipt_at).toLocaleString()}</TableCell>
                                    <TableCell>
                                        {/* <Badge variant={customer.status === "active" ? "default" : "secondary"}>{customer.status}</Badge> */}
                                    </TableCell>
                                    {/* <TableCell className="text-right">
                                        <Button size="sm" variant="ghost" onClick={() => setSelectedCustomer(customer)}>
                                            <Eye className="w-4 h-4" />
                                        </Button>
                                    </TableCell> */}
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Dialog open={!!selectedCustomer} onOpenChange={(open) => !open && setSelectedCustomer(null)}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>{selectedCustomer?.user_email} - Receipt History</DialogTitle>
                    </DialogHeader>

                    {selectedCustomer && (
                        <>
                            {/* <UserPartnerDetails selectedCustomer={selectedCustomer} /> */}
                            <PointsEarnHistory />
                            <PointsRedeemHistory />
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </>
    )
}
