import { ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip, Bar, BarChart } from "recharts";
import { selectedUser } from "../data/usersData";

export default function CouponRedemptionByCategory() {
    return (
        <div className="space-y-3">
            {/* <div className="font-semibold">Coupon Redemption by Category</div> */}
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={selectedUser.couponRedemptionByCategory}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="redeemed" fill="#10b981" name="Redeemed" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}