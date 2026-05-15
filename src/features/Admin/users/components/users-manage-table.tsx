// import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { User } from "../types/usersTypes"
import { Link, Navigate, useNavigate } from "react-router-dom";
// import { Eye } from "lucide-react"
// import { Button } from "@/components/ui/button";
// import QuickInfoCardsAllUsersStats from "./user-details/quick-info-cards-all-users";
// import { Separator } from "@/components/ui/separator";

type UsersManageTableProps = {
    filteredUsers: User[]
}

export default function UsersManageTable({ filteredUsers }: UsersManageTableProps) {
    const navigate = useNavigate();

    return (
        <>
            <Table>
                <TableHeader>
                    <TableRow>
                        {/* <TableHead>Name</TableHead> */}
                        <TableHead>Email</TableHead>
                        <TableHead>Partners</TableHead>
                        <TableHead>Receipts</TableHead>
                        <TableHead>Total Spend</TableHead>
                        <TableHead>Points Earned</TableHead>
                        <TableHead>Redeemed</TableHead>
                        <TableHead>Claimed</TableHead>
                        {/* <TableHead>Redeem</TableHead> */}
                        {/* <TableHead>Claim</TableHead> */}
                        {/* <TableHead>Status</TableHead> */}
                        {/* <TableHead className="text-center">Actions</TableHead> */}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredUsers.map((user) => (
                        <TableRow key={user._id}
                            onClick={() => { navigate(`/admin/users/${user._id}`) }}
                        >
                            {/* <TableCell className="font-medium">{user.name}</TableCell> */}
                            <TableCell>{user.email}</TableCell>
                            <TableCell>{user.partner_store_count}</TableCell>
                            <TableCell>{user.total_receipts_count}</TableCell>
                            <TableCell>{user.total_amount_spend}</TableCell>
                            <TableCell>{user.total_points_earned}</TableCell>
                            <TableCell>{user.total_points_redeemed}</TableCell>
                            <TableCell>{user.total_points_claimed}</TableCell>
                            {/* <TableCell>{user.total_redeem_count}</TableCell> */}
                            {/* <TableCell>{user.total_claim_count}</TableCell> */}

                            {/* <TableCell>
                            {user.status === "ok" ? <Badge>OK</Badge> : <Badge variant="destructive">Flagged</Badge>}
                        </TableCell> */}
                            {/* <TableCell className="text-right"> */}
                            {/* <TableCell>
                            <div className="flex items-center justify-center gap-2">
                                <Link to={`/admin/users/${user._id}`}>
                                    <Button size="sm" variant="ghost">
                                        <Eye className="w-4 h-4 mr-1" />
                                        View Details
                                    </Button>
                                </Link>
                            </div>
                        </TableCell> */}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </>
    )
}