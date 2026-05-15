"use client";

import { useToast2 } from "@/hooks/ui/use-toast2";
import { useEffect, useState } from "react";
import { Toast } from "./toast";

export function ToastContainer() {
  const { toasts, removeToast } = useToast2();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-x-0 top-0 z-50 flex flex-col items-center gap-2 px-4 py-4 sm:px-6">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          toast={toast}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
}
