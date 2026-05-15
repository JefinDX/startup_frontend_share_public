import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis }
    from "recharts";
import { selectedUser } from "../data/usersData";

const dailyActiveData = [
    { day: "Mon", active: 1240 },
    { day: "Tue", active: 1398 },
    { day: "Wed", active: 980 },
    { day: "Thu", active: 1908 },
    { day: "Fri", active: 2800 },
    { day: "Sat", active: 2290 },
    { day: "Sun", active: 2000 },
]

export default function UserDetailsEngagement() {
    return (
        <>
            <div className="space-y-4">
                <div>
                    <div className="font-semibold mb-2">Engagement Metrics</div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-muted p-3 rounded-lg">
                            <div className="text-xs text-muted-foreground">Coupons Opened</div>
                            <div className="text-2xl font-bold">{selectedUser.couponsOpened}</div>
                        </div>
                        <div className="bg-muted p-3 rounded-lg">
                            <div className="text-xs text-muted-foreground">Offers Interacted</div>
                            <div className="text-2xl font-bold">{selectedUser.offersInteracted}</div>
                        </div>
                    </div>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={dailyActiveData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="day" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="active" stroke="#3b82f6" name="Active Users" />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </>
    )
}