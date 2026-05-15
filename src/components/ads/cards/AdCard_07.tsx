import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import AdFullView from "../AdFullView";
import { Separator } from "../../ui/separator";
import { Img } from "react-image";

interface AdCard_Props {
  index: number;
  adDetails: any;
  updateAdsWatched: (adId: string) => void;
}

// the v0 given card - changed to Card component - but responsive
export default function AdCard_07({
  adDetails,
  index,
  updateAdsWatched,
}: AdCard_Props) {
  return (
    <Card className="w-full max-w-3xl mx-auto p-4 mb-4">
      <div className="h-full flex">
        {/* Left half - Image */}
        <div className="w-3/5 content-center">
          {/* <div className="w-1/2 relative flex justify-center items-center"> */}
          <Img
            src={adDetails.thumbnailUrl}
            alt="Card image"
            // layout="fill"
            // objectFit="cover"
            className="rounded-l-lg"
          />
        </div>

        {/* Right half - Content */}
        <div className="flex flex-col">
          <CardHeader className="flex-row justify-end p-2">
            <Badge variant="secondary">{adDetails.coins} rewards</Badge>
          </CardHeader>

          <CardContent className="flex-grow grid gap-4 content-center py-2">
            {/* <h2 className="text-xl font-semibold">{image.title}</h2> */}

            {/* <div className="flex items-center space-x-2">
              <Label htmlFor="terms">{image.title}</Label>
            </div> */}

            <div>
              <div className="space-y-1">
                <h4 className="text-sm font-medium leading-none">
                  {adDetails.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {/* An open-source UI component library. */}
                </p>
              </div>
              <Separator className="my-4" />
              <div className="flex h-5 items-center space-x-4 text-sm">
                <div>{adDetails.duration} sec</div>
                {/* <Separator orientation="vertical" />
                <div>2 questions</div>
                <Separator orientation="vertical" />
                <div>5 surveys</div> */}
              </div>
            </div>
          </CardContent>

          <CardFooter className="justify-end p-2">
            <AdFullView
              adId={adDetails._id}
              url={adDetails.src}
              videoUrl={adDetails.src}
              index={index}
              updateAdsWatched={updateAdsWatched}
            />
          </CardFooter>
        </div>
      </div>
    </Card>

    // import { Img } from "react-image";
    // import { Badge } from "@/components/ui/badge";
    // import {
    //   Card,
    //   CardContent,
    //   CardFooter,
    //   CardHeader,
    // } from "@/components/ui/card";
    // import AdFullView_03 from "./AdFullView_03";

    // interface AdCard_Props {
    //   index: number;
    //   image: any;
    // }

    // // the v0 given card - changed to Card component - but responsive
    // export default function AdCard_06({ image }: AdCard_Props) {
    //   return (
    //     <Card className="w-full max-w-3xl mx-auto p-4 mb-4">
    //       <div className="h-full">
    //         {/* Right half - Content */}
    //         <div className="flex flex-col">
    //           <CardHeader className="flex-row justify-end p-2">
    //             <Badge variant="secondary">{image.coins} rewards</Badge>
    //           </CardHeader>

    //           <CardContent className="flex-grow grid gap-4 content-center py-2">
    //             <h2 className="text-xl font-semibold">{image.title}</h2>
    //           </CardContent>

    //           <CardFooter className="justify-end p-2">
    //             <AdFullView_03
    //               adId={image._id}
    //               url={image.src}
    //               videoUrl={image.src}
    //             />
    //           </CardFooter>
    //         </div>
    //       </div>
    //     </Card>

    //v0 given original style below
    // <Card className="w-full max-w-3xl mx-auto">
    //   <div className="flex">
    //     {/* Left half - Image */}
    //     <div className="w-1/2 relative">
    //       <Img
    //         src={image.src}
    //         alt="Card image"
    //         // layout="fill"
    //         // objectFit="cover"
    //         className="rounded-l-lg"
    //       />
    //     </div>

    //     {/* Right half - Content */}
    //     <div className="w-1/2 flex flex-col">
    //       <CardHeader className="flex-row justify-end pb-2">
    //         <Badge variant="secondary">Status</Badge>
    //       </CardHeader>

    //       <CardContent className="flex-grow grid gap-4 content-center py-2">
    //         <h2 className="text-xl font-semibold">Card Title</h2>
    //         <p className="text-muted-foreground">
    //           This is some sample text for the card. It can be replaced with any
    //           content you want.
    //         </p>
    //         <Select>
    //           <SelectTrigger className="w-full">
    //             <SelectValue placeholder="Select an option" />
    //           </SelectTrigger>
    //           <SelectContent>
    //             <SelectItem value="option1">Option 1</SelectItem>
    //             <SelectItem value="option2">Option 2</SelectItem>
    //             <SelectItem value="option3">Option 3</SelectItem>
    //           </SelectContent>
    //         </Select>
    //       </CardContent>

    //       <CardFooter className="justify-end pt-2">
    //         <Button>Action</Button>
    //       </CardFooter>
    //     </div>
    //   </div>
    // </Card>
  );
}
