import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { selectedUser } from "../../../data/usersData";

export default function PointsRedeemHistory() {
    return (
        <Table className="text-xs">
            <TableHeader>
                <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead className="text-right">Points Redeemed</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {selectedUser.pointsRedeemsTable.map((item, idx) => (
                    <TableRow key={idx}>
                        <TableCell>{item.date}</TableCell>
                        <TableCell>{item.reason}</TableCell>
                        <TableCell className="text-right font-semibold text-red-600">-{item.pointsRedeemed}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}