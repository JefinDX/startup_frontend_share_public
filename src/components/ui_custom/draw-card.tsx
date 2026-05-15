"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"
// import Link from "next/link"
import { Link } from "react-router-dom";

interface DrawCardProps {
  draw: any
}

export function DrawCard({ draw }: DrawCardProps) {
  const now = new Date()
  const isActive = new Date(draw.startDate) <= now && new Date(draw.endDate) >= now
  const isEnded = new Date(draw.endDate) < now

  const daysLeft = Math.ceil((new Date(draw.endDate).getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl">{draw.title}</CardTitle>
            <CardDescription>{draw.description}</CardDescription>
          </div>
          <Badge variant={isActive ? "default" : isEnded ? "secondary" : "outline"}>
            {isActive ? "Active" : isEnded ? "Ended" : "Upcoming"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="space-y-4">
          {/* Prize Section */}
          <div className="rounded-lg bg-muted p-3">
            <p className="text-sm font-medium text-muted-foreground">Prize</p>
            <p className="text-lg font-bold">{draw.prizeTitle}</p>
            <p className="text-xs text-muted-foreground">{draw.prizeDescription}</p>
          </div>

          {/* Draw Details */}
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <p className="text-muted-foreground">Ticket Price</p>
              <p className="font-semibold">{draw.ticketPrice} points</p>
            </div>
            <div>
              <p className="text-muted-foreground">Available Tickets</p>
              <p className="font-semibold">
                {draw.totalTickets - draw.soldTickets} / {draw.totalTickets}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Participants</p>
              <p className="font-semibold">{Math.floor(draw.soldTickets / 5)} users</p>
            </div>
            <div>
              <p className="text-muted-foreground">{isActive ? "Time Left" : "Ends"}</p>
              <p className="font-semibold">{isActive ? `${daysLeft}d` : format(new Date(draw.endDate), "MMM d")}</p>
            </div>
          </div>

          {/* Eligibility */}
          <div className="text-xs text-muted-foreground">
            <p>Min points required: {draw.eligibilityRules.minPoints}</p>
            <p>Max tickets per user: {draw.eligibilityRules.maxTicketsPerUser}</p>
          </div>

          {/* Action Button */}
          <Link to={`/draw/${draw._id}`} className="w-full">
            <Button className="w-full" disabled={isEnded || !isActive}>
              {isEnded ? "Draw Ended" : "Buy Tickets"}
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
