import { ResponsiveContainer, Pie, Cell, Tooltip, Legend, PieChart } from "recharts";
import { selectedUser } from "../data/usersData";

export default function UserDetailsCategoryWiseSpending() {
    return (
        <div className="space-y-4">
            {/* <div className="font-semibold">Category-wise Spending</div> */}
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie data={selectedUser.categorySpending} dataKey="amount" nameKey="category" cx="50%" cy="50%" outerRadius={100} label>
                        {selectedUser.categorySpending.map((_, i) => (
                            <Cell key={`cell-${i}`} fill={["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"][i % 5]} />
                        ))}
                    </Pie>
                    <Tooltip formatter={(value) => `₹${value}`} />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    )
}