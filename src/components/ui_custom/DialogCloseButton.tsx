import { X } from "lucide-react";
import { Button } from "../ui/button";
import { DialogClose } from "../ui/dialog";

export default function DialogCloseButton_custom() {
    return (
        <DialogClose asChild>
            <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-2 rounded-sm opacity-70 ring-offset-background 
                transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring 
                focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent 
                data-[state=open]:text-muted-foreground">
                <X className="h-3 w-3" />
                <span className="sr-only">Close</span>
            </Button>
        </DialogClose>
    )
}