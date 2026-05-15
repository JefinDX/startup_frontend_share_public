// import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Link } from "react-router-dom";
// import { Eye } from "lucide-react"
import { MerchantDetail } from "../types/partners";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";

type Props = {
    partners: MerchantDetail[];
    refetch: () => void;
}

export default function PartnersTable({ partners, refetch }: Props) {
    const navigate = useNavigate();

    // function approve(id: string) {
    //     setRows((prev) => prev.map((m) => (m._id === id ? { ...m, status: "active" } : m)))
    // }
    // function suspend(id: string, value: boolean) {
    //     setRows((prev) => prev.map((m) => (m._id === id ? { ...m, status: value ? "suspended" : "active" } : m)))
    // }

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Name</TableHead>
                    {/* <TableHead>Plan</TableHead> */}
                    {/* <TableHead>Status</TableHead> */}
                    <TableHead className="text-right">Total Users</TableHead>
                    <TableHead className="text-right">Total Receipts</TableHead>
                    <TableHead className="text-right">Points Issued</TableHead>
                    <TableHead className="text-right">Points Redeemed</TableHead>
                    {/* <TableHead className="text-right">Actions</TableHead> */}
                    <TableHead className="text-right">Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {partners.map((partner) => (
                    <TableRow key={partner._id} onClick={() => navigate(`/admin/merchants/${partner._id}`)}>
                        <TableCell className="font-medium">{partner.store_name}</TableCell>
                        {/* <TableCell>
                                <Badge variant="outline">{m.plan}</Badge>
                            </TableCell> */}
                        {/* <TableCell>
                                {m.status === "active" && <Badge>Active</Badge>}
                                {m.status === "pending" && <Badge variant="secondary">Pending</Badge>}
                                {m.status === "suspended" && <Badge variant="destructive">Suspended</Badge>}
                            </TableCell> */}
                        <TableCell className="text-right">{partner.users_count.toLocaleString()}</TableCell>
                        <TableCell className="text-right">{partner.transactions_count.toLocaleString()}</TableCell>
                        <TableCell className="text-right">{partner.points_issued?.toLocaleString()}</TableCell>
                        <TableCell className="text-right">{partner.points_redeemed?.toLocaleString()}</TableCell>
                        <TableCell className="text-right">
                            <Badge variant={partner.status === "active" ? "default" : "secondary"}>{partner.status}</Badge>
                        </TableCell>
                        {/* <TableCell className="text-right">
                                {m.status === "pending" ? (
                                    <Button size="sm" onClick={() => approve(m.id)}>
                                        Approve
                                    </Button>
                                ) : (
                                    <div className="flex items-center justify-end gap-2">
                                        <Link to={`/admin/merchants/${m.id}`}>
                                            <Button size="sm" variant="ghost">
                                                <Eye className="w-4 h-4 mr-1" />
                                                View Details
                                            </Button>
                                        </Link>
                                        <span className="text-xs text-muted-foreground">Suspend</span>
                                        <Switch checked={m.status === "suspended"} onCheckedChange={(v) => suspend(m.id, v)} />
                                    </div>
                                )}
                            </TableCell> */}
                        {/* <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                                <Link to={`/admin/merchants/${partner._id}`}>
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
    )
}