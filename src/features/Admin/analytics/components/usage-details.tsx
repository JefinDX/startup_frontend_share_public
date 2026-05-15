import { ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip, Bar, BarChart } from "recharts";

const heatmapData = [
    { time: "6-9 AM", usage: 120 },
    { time: "9-12 PM", usage: 320 },
    { time: "12-3 PM", usage: 450 },
    { time: "3-6 PM", usage: 280 },
    { time: "6-9 PM", usage: 720 },
    { time: "9-12 AM", usage: 320 },
]

export default function UserDetailsUsage() {
    return (
        <div className="space-y-4">
            <div className="font-semibold">Usage by Time of Day</div>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={heatmapData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="usage" fill="#f59e0b" />
                </BarChart>
            </ResponsiveContainer>
            <div className="text-xs text-muted-foreground">Peak usage between 6-9 PM</div>
        </div>
    )
}