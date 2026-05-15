import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { RedemptionData } from "../../../types/usersTypes";

type PointsRedeemHistoryProps = {
    redemptionData: RedemptionData[]
}

export default function PointsRedeemHistory2({ redemptionData }: PointsRedeemHistoryProps) {
    console.log(redemptionData)
    return (
        <Table className="text-xs">
            <TableHeader>
                <TableRow>
                    <TableHead>Rewards Id</TableHead>
                    <TableHead>Points Redeemed</TableHead>
                    <TableHead>Redeemed Date</TableHead>
                    <TableHead>Claimed Date</TableHead>
                    <TableHead>Location</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {redemptionData.map((item, idx) => (
                    <TableRow key={idx}>
                        <TableCell>{item._id}</TableCell>
                        <TableCell className="font-semibold text-red-600">-{item.points_spent}</TableCell>
                        <TableCell>{new Date(item.created_at).toLocaleString()}</TableCell>
                        <TableCell>{item.claimed_at && new Date(item.claimed_at).toLocaleString()}</TableCell>
                        <TableCell></TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}