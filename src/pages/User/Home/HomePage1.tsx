import HomePageMainSection from "../../../layouts/homepage/MainSection";
import HomePageTopBar from "../../../layouts/homepage/TopBar";
import { HomePageFooter } from "../../../layouts/homepage/Footer";
import HomePageLayout from "@/layouts/HomePageLayout";
// import { SharedStateProvider } from "@/context/RewardPointsContext";

export default function HomePage() {
  return (
    <>
      <HomePageLayout>
        {/* <SharedStateProvider> */}
        <HomePageTopBar />
        <HomePageMainSection />
        <HomePageFooter />
        {/* </SharedStateProvider> */}
      </HomePageLayout>
    </>
  );
}
