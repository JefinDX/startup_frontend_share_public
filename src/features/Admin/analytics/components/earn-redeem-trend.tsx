import { ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Line, LineChart } from "recharts";
import { selectedUser } from "../data/usersData";

export default function UserDetailsEarnRedeemTrend() {
    return (
        <div className="space-y-3">
            <div className="font-semibold">Earn vs Redeem Trend (Monthly)</div>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={selectedUser.pointsEarnHistory}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="earned" stroke="#10b981" name="Points Earned" strokeWidth={2} />
                    <Line type="monotone" dataKey="redeemed" stroke="#ef4444" name="Points Redeemed" strokeWidth={2} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    )
}