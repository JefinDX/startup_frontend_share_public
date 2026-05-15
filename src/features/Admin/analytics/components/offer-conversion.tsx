import { ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip, Bar, BarChart } from "recharts";

const funnelData = [
    { name: "Offers Viewed", value: 1000 },
    { name: "Offers Opened", value: 680 },
    { name: "Offers Redeemed", value: 240 },
]

export default function UserDetailsFunnel() {
    return (
        <div className="space-y-4">
            <div className="font-semibold">Offer Conversion Funnel</div>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={funnelData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#3b82f6" />
                </BarChart>
            </ResponsiveContainer>
            <div className="text-xs text-muted-foreground">
                Conversion Rate: {((240 / 1000) * 100).toFixed(1)}%
            </div>
        </div>
    )
}