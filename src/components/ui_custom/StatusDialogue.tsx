"use client"

import type React from "react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { CheckCircle2, XCircle } from "lucide-react"
import { cn } from "@/lib/utils"

type StatusVariant = "success" | "error"

export interface StatusDialogProps {
  variant: StatusVariant
  title: string
  description?: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

const stylesByVariant: Record<
  StatusVariant,
  {
    // container accents
    badgeBg: string
    badgeText: string
    // button styles
    actionClass: string
    // icon component
    Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  }
> = {
  success: {
    badgeBg: "bg-success",
    badgeText: "text-success-foreground",
    actionClass: "bg-success text-success-foreground hover:opacity-90",
    Icon: CheckCircle2,
  },
  error: {
    badgeBg: "bg-destructive",
    badgeText: "text-destructive-foreground",
    actionClass: "bg-destructive text-destructive-foreground hover:opacity-90",
    Icon: XCircle,
  },
}

export function StatusDialog({ variant, title, description, open, onOpenChange }: StatusDialogProps) {
  const cfg = stylesByVariant[variant]
  const Icon = cfg.Icon

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/* <DialogContent className="sm:max-w-[420px]"> */}
      <DialogContent className="sm:max-w-[420px] [&>button]:hidden">
        <DialogHeader className="space-y-3">
          <div className={cn("inline-flex h-10 w-10 items-center justify-center rounded-full ml-auto", cfg.badgeBg)}>
            <Icon aria-hidden className={cn("h-6 w-6", cfg.badgeText)} />
            <span className="sr-only">{variant === "success" ? "Success" : "Error"}</span>
          </div>
          <DialogTitle className="text-pretty">{title}</DialogTitle>
          {description ? <DialogDescription className="text-pretty">{description}</DialogDescription> : null}
        </DialogHeader>
        <DialogFooter className="gap-2 sm:gap-2">
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Okay
          </Button>
          {/* <Button className={cfg.actionClass} onClick={() => onOpenChange(false)}>
            Okay
          </Button> */}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
