import { Img } from "react-image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface AdCard_Props {
  index: number;
  image: any;
}

// the v0 given card
export default function AdCard_02({}: AdCard_Props) {
  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="flex flex-col sm:flex-row overflow-hidden rounded-lg border border-gray-200 shadow-md">
        {/* Left half - Image */}
        <div className="sm:w-1/2 relative h-48 sm:h-auto">
          {/* <Image
            src="/placeholder.svg?height=300&width=400"
            alt="Card image"
            layout="fill"
            objectFit="cover"
          /> */}
          <Img
            src="/placeholder.svg?height=300&width=400"
            alt="Card image"
            // layout="fill"
            // objectFit="cover"
          />
        </div>

        {/* Right half - Content */}
        <div className="sm:w-1/2 p-4 flex flex-col">
          {/* Top right - Badge */}
          <div className="self-end mb-4">
            <Badge variant="secondary">Status</Badge>
          </div>

          {/* Middle - Text and Dropdown */}
          <div className="flex-grow grid gap-4 content-center">
            <h2 className="text-xl font-semibold">Card Title</h2>
            <p className="text-gray-600">
              This is some sample text for the card. It can be replaced with any
              content you want.
            </p>
            <Select>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select an option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="option1">Option 1</SelectItem>
                <SelectItem value="option2">Option 2</SelectItem>
                <SelectItem value="option3">Option 3</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Bottom right - Button */}
          <div className="self-end mt-4">
            <Button>Action</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
