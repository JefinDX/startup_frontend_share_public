import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DrawCard } from "@/components/ui_custom/draw-card"
import { NotificationCenter } from "@/components/ui_custom/notification-center"
import { Ticket, Gift, Zap } from "lucide-react"

interface Draw {
    _id: string
    title: string
    description: string
    prizeTitle: string
    prizeValue: string
    prizeDescription: string
    ticketPrice: number
    totalTickets: number
    soldTickets: number
    startDate: string
    endDate: string
    status: string
    winnerId?: string
    eligibilityRules: {
        minPoints: number
        maxTicketsPerUser: number
    }
}

export default function LuckyDraw() {
    const [draws, setDraws] = useState<Draw[]>([])
    const [userPoints, setUserPoints] = useState(1000)
    const [loading, setLoading] = useState(true)
    const [activeTab, setActiveTab] = useState("active")
    const userId = "user-1" // In real app, get from auth

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true)

                // Initialize user
                // await fetch("/api/users", {
                //     method: "POST",
                //     headers: { "Content-Type": "application/json" },
                //     body: JSON.stringify({ userId, name: "Demo User", email: "user@example.com" }),
                // })

                // Fetch draws
                const drawsRes = await fetch("/api/draws")
                const drawsData = await drawsRes.json()
                setDraws(drawsData.draws || [])

                // Fetch user points
                const pointsRes = await fetch(`/api/users?userId=${userId}`)
                const pointsData = await pointsRes.json()
                setUserPoints(pointsData.points || 1000)
            } catch (error) {
                console.error("Error fetching data:", error)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [])

    const activeDraws = draws.filter((d) => d.status === "active")
    const upcomingDraws = draws.filter((d) => d.status === "draft")
    const completedDraws = draws.filter((d) => d.status === "completed")

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            {/* Header */}
            <header className="border-b border-slate-700 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 bg-gradient-to-br from-purple-400 to-pink-600 rounded-lg flex items-center justify-center">
                            <Gift className="h-6 w-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-white">Lucky Draw</h1>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Points Display */}
                        <div className="flex items-center gap-2 bg-slate-800/50 px-4 py-2 rounded-lg border border-slate-700">
                            <Zap className="h-5 w-5 text-yellow-400" />
                            <span className="text-lg font-bold text-white">{userPoints} Points</span>
                        </div>

                        {/* Notification Center */}
                        <NotificationCenter userId={userId} />
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 py-8">
                {/* Hero Section */}
                <div className="mb-12">
                    <div className="rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 p-8 text-white">
                        <h2 className="text-4xl font-bold mb-2">Win Amazing Prizes</h2>
                        <p className="text-purple-100 mb-4">
                            Earn points through activities and use them to buy lucky draw tickets
                        </p>
                        <div className="flex items-center gap-2">
                            <Ticket className="h-5 w-5" />
                            <span>Active Draws: {activeDraws.length}</span>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <TabsList className="grid w-full max-w-md grid-cols-3 bg-slate-800 border border-slate-700">
                        <TabsTrigger value="active">Active</TabsTrigger>
                        <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                        <TabsTrigger value="completed">Results</TabsTrigger>
                    </TabsList>

                    {/* Active Draws */}
                    <TabsContent value="active" className="mt-8">
                        {activeDraws.length === 0 ? (
                            <Card className="p-8 text-center bg-slate-800/50 border-slate-700">
                                <p className="text-slate-300">No active draws at the moment</p>
                            </Card>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {activeDraws.map((draw) => (
                                    <DrawCard key={draw._id} draw={draw} />
                                ))}
                            </div>
                        )}
                    </TabsContent>

                    {/* Upcoming Draws */}
                    <TabsContent value="upcoming" className="mt-8">
                        {upcomingDraws.length === 0 ? (
                            <Card className="p-8 text-center bg-slate-800/50 border-slate-700">
                                <p className="text-slate-300">No upcoming draws scheduled</p>
                            </Card>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {upcomingDraws.map((draw) => (
                                    <DrawCard key={draw._id} draw={draw} />
                                ))}
                            </div>
                        )}
                    </TabsContent>

                    {/* Completed Draws */}
                    <TabsContent value="completed" className="mt-8">
                        {completedDraws.length === 0 ? (
                            <Card className="p-8 text-center bg-slate-800/50 border-slate-700">
                                <p className="text-slate-300">No completed draws yet</p>
                            </Card>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {completedDraws.map((draw) => (
                                    <DrawCard key={draw._id} draw={draw} />
                                ))}
                            </div>
                        )}
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    )
}
