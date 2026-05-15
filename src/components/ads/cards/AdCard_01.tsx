import { Img } from "react-image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import AdFullView from "../AdFullView";

interface AdCard_Props {
  index: number;
  image: any;
}

//the first created card - which looks good
export default function AdCard_01({ index, image }: AdCard_Props) {
  return (
    <Card
      key={index}
      className="p-4 mb-4 flex justify-center items-center min-h-48 max-h-96"
    >
      <CardContent className="h-full w-full p-0 relative">
        <CardFooter className="w-full justify-end p-2 absolute top-0">
          <Badge variant="secondary">{image.coins} rewards</Badge>
        </CardFooter>
        <Img src={image.src} alt={image.alt} className="max-h-full w-1/2" />
        <CardFooter className="w-full justify-end p-2 absolute bottom-0 right-0">
          <AdFullView
            adId="testerr"
            url={image.src}
            videoUrl={image.videoUrl}
          />
        </CardFooter>
      </CardContent>
    </Card>
  );
}
