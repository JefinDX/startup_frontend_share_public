import { useEffect, useState } from "react";
// import AdCard_01 from "@/components/ads/AdCard_01";
// import AdCard_02 from "@/components/ads/AdCard_02";
// import AdCard_03 from "@/components/ads/AdCard_03";
// import AdCard_04 from "@/components/ads/AdCard_04";
// import AdCard_05 from "@/components/ads/AdCard_05";
// import AdCard_06 from "@/components/ads/cards/AdCard_06";
import { Label } from "@/components/ui/label";
import AdCard_07 from "@/components/ads/cards/AdCard_07";

export default function HomePageAdCards() {
  const [ads, setAds] = useState<Array<any>>([]);
  useEffect(() => {
    fetch(`${import.meta.env.VITE_BACKEND_URL}/ads`, {
      credentials: "include",
      headers: {
        "ngrok-skip-browser-warning": "true",
      },
    })
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        data.forEach(function (eachItem: any) {
          eachItem.watched = false;
        });
        setAds(data);
      })
      .catch((err) => {
        console.error(err.message);
      });
  }, []);

  const updateAdsWatched = (adId: string) => {
    setAds(
      ads.map((eachAd) => {
        if (eachAd._id != adId) return eachAd;
        else return { ...eachAd, watched: true };
      })
    );
  };

  return (
    <>
      {ads?.length > 0 ? (
        <div className="container mx-auto px-4 py-4">
          <div className="grid lg:grid-cols-3 md:grid-cols-2 w-full">
            {ads.map(
              (eachAd, index) =>
                !eachAd.watched && (
                  <AdCard_07
                    key={index}
                    index={index}
                    adDetails={eachAd}
                    updateAdsWatched={updateAdsWatched}
                  />
                )
            )}
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center p-10">
          <Label>{"No more ads to show.. :-("}</Label>
        </div>
      )}
    </>
  );
}

// old code for card from this page
// <Card
//   key={index}
//   className="p-4 mb-4 flex justify-center items-center min-h-48 max-h-96"
// >
//   <CardContent className="h-full w-full p-0 relative">
//     <CardFooter className="w-full justify-end p-2 absolute top-0">
//       <Badge variant="secondary">{image.coins} rewards</Badge>
//     </CardFooter>

//     <Img
//       src={image.src}
//       alt={image.alt}
//       className="max-h-full w-1/2"
//     />

//     <CardFooter className="w-full justify-end p-2 absolute bottom-0 right-0">
//       {/* <AdFullViewPage AdId="abc" /> */}
//       <AdFullViewPage03
//         AdId="testerr"
//         url={image.src}
//         videoUrl={image.videoUrl}
//       />
//     </CardFooter>
//   </CardContent>
// </Card>
