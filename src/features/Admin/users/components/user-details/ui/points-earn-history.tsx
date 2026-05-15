import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { selectedUser } from "../../../data/usersData";

export default function PointsEarnHistory() {
    return (
        <Table className="text-xs">
            <TableHeader>
                <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Merchant</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead className="text-right">Points Earned</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {selectedUser.pointsEarnsTable.map((item, idx) => (
                    <TableRow key={idx}>
                        <TableCell>{item.date}</TableCell>
                        <TableCell>{item.merchant}</TableCell>
                        <TableCell className="text-right">₹{item.amount}</TableCell>
                        <TableCell className="text-right font-semibold text-green-600">+{item.pointsEarned}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}