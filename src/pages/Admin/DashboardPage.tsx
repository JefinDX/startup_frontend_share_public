"use client"

import { StatsCards } from "@/components/admin/stats-cards"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom";
// import AdminLayout from "@/layouts/AdminPageLayout"

export default function AdminDashboardPage() {
    return (
        // <AdminLayout>
        <div className="space-y-6">
            <StatsCards
                stats={[
                    { label: "Total Merchants", value: "128", trend: "+6 this week" },
                    { label: "Active Users", value: "42,310", trend: "+2.1%" },
                    { label: "Receipts Pending", value: "384", trend: "Queue health: OK" },
                    { label: "Fraud Flags", value: "19", trend: "3 new" },
                ]}
            />

            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-wrap gap-2">
                        <Button asChild>
                            <Link to="/admin/merchants">Approve Merchants</Link>
                        </Button>
                        <Button asChild variant="secondary">
                            <Link to="/admin/receipts">Review Receipts</Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link to="/admin/offers">Manage Offers</Link>
                        </Button>
                        <Button asChild variant="ghost">
                            <Link to="/admin/analytics">View Analytics</Link>
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Announcements</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <p className="text-sm text-muted-foreground">Publish platform-wide announcements or policy changes here.</p>
                        <ul className="list-disc pl-5 text-sm">
                            <li>OCR model updated to v3.1</li>
                            <li>New points-to-currency default ratio proposal: 1:1</li>
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
        // </AdminLayout>
    )
}
