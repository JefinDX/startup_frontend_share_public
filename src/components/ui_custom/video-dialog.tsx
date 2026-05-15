// "use client"

import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function VideoDialog() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Open Video Dialog</Button>
      </DialogTrigger>
      <DialogContent className="max-w-[90vw] max-h-[90vh] p-0">
        <div className="flex flex-col h-[90vh]">
          <div className="h-[75%] bg-black">
            <video
              className="w-full h-full object-contain"
              controls
              src="/placeholder.svg?height=720&width=1280"
            >
              Your browser does not support the video tag.
            </video>
          </div>
          <div className="h-[25%] p-4 overflow-y-auto">
            <h2 className="text-2xl font-bold mb-2">Video Title</h2>
            <p className="text-sm text-gray-600 mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
              auctor, nunc id aliquam tincidunt, nisl nunc tincidunt nunc, vitae
              aliquam nunc nunc vitae nunc. Sed euismod, nunc id aliquam
              tincidunt, nisl nunc tincidunt nunc, vitae aliquam nunc nunc vitae
              nunc.
            </p>
            <p className="text-sm text-gray-600">
              Phasellus euismod, nunc id aliquam tincidunt, nisl nunc tincidunt
              nunc, vitae aliquam nunc nunc vitae nunc. Sed euismod, nunc id
              aliquam tincidunt, nisl nunc tincidunt nunc, vitae aliquam nunc
              nunc vitae nunc.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
