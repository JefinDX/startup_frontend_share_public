import { Badge } from "@/components/ui/badge";
import { selectedUser } from "../../data/usersData";

export default function UserDetailsTimeline() {
    return (
        <div className="space-y-6">
            <div className="font-semibold text-lg">User Journey Timeline</div>
            <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 via-purple-400 to-pink-400" />

                {/* Timeline events */}
                <div className="space-y-6">
                    {selectedUser.journeyTimeline.map((event, idx) => {
                        const typeColors: Record<string, { bg: string; dot: string; text: string }> = {
                            join: { bg: "bg-blue-50", dot: "bg-blue-500", text: "text-blue-700" },
                            purchase: { bg: "bg-green-50", dot: "bg-green-500", text: "text-green-700" },
                            reward: { bg: "bg-yellow-50", dot: "bg-yellow-500", text: "text-yellow-700" },
                            tier: { bg: "bg-purple-50", dot: "bg-purple-500", text: "text-purple-700" },
                            campaign: { bg: "bg-indigo-50", dot: "bg-indigo-500", text: "text-indigo-700" },
                            flag: { bg: "bg-red-50", dot: "bg-red-500", text: "text-red-700" },
                            redemption: { bg: "bg-orange-50", dot: "bg-orange-500", text: "text-orange-700" },
                        }
                        const colors = typeColors[event.type] || typeColors.purchase

                        return (
                            <div key={idx} className="relative flex gap-4">
                                {/* Dot on timeline */}
                                <div className={`flex-shrink-0 w-12 h-12 rounded-full ${colors.dot} flex items-center justify-center border-4 border-white shadow-md`}>
                                    <div className="w-2 h-2 bg-white rounded-full" />
                                </div>

                                {/* Event card */}
                                <div className={`flex-1 ${colors.bg} border border-gray-200 p-4 rounded-lg`}>
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <div className={`font-semibold ${colors.text}`}>{event.event}</div>
                                            <div className="text-sm text-muted-foreground mt-1">
                                                {new Date(event.date).toLocaleDateString("en-US", {
                                                    year: "numeric",
                                                    month: "short",
                                                    day: "numeric",
                                                })}
                                            </div>
                                        </div>
                                        <Badge variant="outline" className={colors.text}>
                                            {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                                        </Badge>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}