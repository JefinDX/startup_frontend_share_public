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

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
interface AdCard_Props {
  index: number;
  image: any;
}

// the v0 given card - changed to Card component - but responsive
export default function AdCard_04({ image }: AdCard_Props) {
  return (
    <Card className="w-full max-w-3xl mx-auto">
      <div className="flex flex-col sm:flex-row">
        {/* Left half - Image */}
        <div className="sm:w-1/2 relative h-48 sm:h-auto">
          <Img
            src={image.src}
            alt="Card image"
            // layout="fill"
            // objectFit="cover"
            className="rounded-t-lg sm:rounded-l-lg sm:rounded-tr-none"
          />
        </div>

        {/* Right half - Content */}
        <div className="sm:w-1/2 flex flex-col">
          <CardHeader className="flex-row justify-end pb-2">
            <Badge variant="secondary">Status</Badge>
          </CardHeader>

          <CardContent className="flex-grow grid gap-4 content-center py-2">
            <h2 className="text-xl font-semibold">Card Title</h2>
            <p className="text-muted-foreground">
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
          </CardContent>

          <CardFooter className="justify-end pt-2">
            <Button>Action</Button>
          </CardFooter>
        </div>
      </div>
    </Card>
  );
}
