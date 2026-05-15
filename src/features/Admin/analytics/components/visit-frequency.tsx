import { ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip, Line, LineChart } from "recharts";
import { selectedUser } from "../data/usersData";

export default function UserDetailsVisitFrequency() {
    return (
        <div className="space-y-4">
            {/* <div className="font-semibold">Visit Frequency Trend</div> */}
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={selectedUser.visitTrend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="visits" stroke="#10b981" name="Visits" />
                </LineChart>
            </ResponsiveContainer>
        </div>
    )
}