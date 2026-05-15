export function HorizontalRule() {
  return (
    <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
      <span className="relative z-10 bg-background px-2 text-muted-foreground">
        Or
      </span>
    </div>
  );
}

import { Separator } from "@/components/ui/separator";
export function HorizontalRule2() {
  return (
    <div className="flex items-center gap-2 py-2">
      <Separator className="flex-1" />
      <span className="text-xs text-muted-foreground">OR</span>
      <Separator className="flex-1" />
    </div>
  );
}
