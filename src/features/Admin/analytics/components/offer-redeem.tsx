import { ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip, Bar, BarChart } from "recharts";
import { selectedUser } from "../data/usersData";

export default function OfferRedeemFunnel() {
    return (
        <div className="space-y-3">
            <div className="font-semibold">Offer → Redeem Funnel</div>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={selectedUser.offerRedeemFunnelData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#3b82f6" />
                </BarChart>
            </ResponsiveContainer>
            <div className="text-xs text-muted-foreground">
                Overall Conversion Rate: {((selectedUser.offersRedeemed / selectedUser.offersViewed) * 100).toFixed(1)}%
            </div>
        </div>
    )
}