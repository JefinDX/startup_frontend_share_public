import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { selectedUser } from "../../../data/usersData";
import { ReceiptData } from "../../../types/usersTypes";

type PointsEarnHistoryProps = {
    receiptsData: ReceiptData[];
}

export default function PointsEarnHistory2({ receiptsData }: PointsEarnHistoryProps) {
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
                {receiptsData.map((item, idx) => (
                    <TableRow key={idx}>
                        <TableCell>{new Date(item.created_at).toLocaleString()}</TableCell>
                        <TableCell>{item.store_name}</TableCell>
                        <TableCell className="text-right">₹{item.bill_amount}</TableCell>
                        <TableCell className="text-right font-semibold text-green-600">+{item.reward_points}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}