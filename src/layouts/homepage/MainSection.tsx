import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import ImageGrid from "../../features/user/deals/HomePageDealsCards";
import HomePageSurveyCards02 from "../../features/User/survey/HomePageSurveyCards02";
import HomePageAdCards from "../../features/User/ads/AdsToWatch";
import HomePageSurveyCards01 from "@/features/User/survey/HomePageSurveyCards";
// import ImageCarousel from "../ImageCarousel";

export default function HomePageMainSection() {
  return (
    <main className="min-h-screen bg-gray-100">
      <Tabs defaultValue="ads">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="ads">Ads</TabsTrigger>
          <TabsTrigger value="surveys01">Surveys 01</TabsTrigger>
          <TabsTrigger value="surveys02">Surveys 02</TabsTrigger>
          {/* <TabsTrigger value="deals">Deals</TabsTrigger> */}
        </TabsList>

        <TabsContent value="ads">
          {/* <ImageCarousel /> */}
          <HomePageAdCards />
        </TabsContent>
        <TabsContent value="surveys01">
          <HomePageSurveyCards01 />
        </TabsContent>
        <TabsContent value="surveys02">
          <HomePageSurveyCards02 />
        </TabsContent>
        {/* <TabsContent value="deals">
          <ImageGrid />
        </TabsContent> */}
      </Tabs>

      {/* <HomePageAdCards /> */}
    </main>
  );
}
