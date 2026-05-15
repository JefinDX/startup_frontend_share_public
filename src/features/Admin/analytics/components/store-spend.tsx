import { ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip, Bar, BarChart } from "recharts";
import { selectedUser } from "../data/usersData";

export default function UserDetailsStoreWiseSpending() {
    return (
        <div className="space-y-4">
            {/* <div className="font-semibold">Store-wise Spending</div> */}
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={selectedUser.storeSpending}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="store" />
                    <YAxis />
                    <Tooltip formatter={(value) => `₹${value}`} />
                    <Bar dataKey="amount" fill="#3b82f6" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}