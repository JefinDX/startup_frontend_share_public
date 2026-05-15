"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { X, CheckCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect } from "react";
import type { Toast as ToastType } from "@/hooks/ui/use-toast2";

const toastVariants = cva(
  "relative w-full max-w-sm overflow-hidden rounded-lg border p-4 shadow-md transition-all data-[swipe=move]:translate-x-[var(--swipe-move-x)] data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--swipe-end-x)]",
  {
    variants: {
      variant: {
        default: "bg-background text-foreground",
        success:
          "border-green-200 bg-green-50 text-green-900 dark:border-green-800 dark:bg-green-950 dark:text-green-50",
        error:
          "border-red-200 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-50",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface ToastProps extends VariantProps<typeof toastVariants> {
  toast: ToastType;
  onClose: () => void;
}

export function Toast({ toast, onClose, variant }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, toast.duration || 5000);

    return () => clearTimeout(timer);
  }, [toast.duration, onClose]);

  const Icon =
    toast.variant === "success"
      ? CheckCircle
      : toast.variant === "error"
        ? AlertCircle
        : null;

  return (
    <div
      className={cn(
        toastVariants({ variant: toast.variant }),
        "animate-in fade-in slide-in-from-top-full"
      )}
    >
      <div className="flex items-start gap-3">
        {Icon && (
          <Icon
            className={cn(
              "h-5 w-5",
              toast.variant === "success"
                ? "text-green-600 dark:text-green-400"
                : toast.variant === "error"
                  ? "text-red-600 dark:text-red-400"
                  : ""
            )}
          />
        )}
        <div className="flex-1 space-y-1">
          {toast.title && <div className="font-medium">{toast.title}</div>}
          {toast.description && (
            <div className="text-sm opacity-90">{toast.description}</div>
          )}
        </div>
        <button
          onClick={onClose}
          className={cn(
            "shrink-0 rounded-md p-1 transition-colors",
            toast.variant === "success"
              ? "text-green-600 hover:bg-green-100 dark:text-green-400 dark:hover:bg-green-900"
              : toast.variant === "error"
                ? "text-red-600 hover:bg-red-100 dark:text-red-400 dark:hover:bg-red-900"
                : "text-foreground/50 hover:bg-accent hover:text-foreground"
          )}
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </button>
      </div>
    </div>
  );
}
