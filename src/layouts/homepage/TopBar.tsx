// import SearchBar from "@/components/SearchBar";
// import { ProfileIcon } from "@/components/ProfileIcon";
// import { BurgerMenu } from "@/components/BurgerMenu";
import { Button } from "@/components/ui/button";
import RewardsPointsBalance from "../../components/ui_custom/RewardPointsBalance";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function HomePageTopBar({
  showBackBtn = false,
}: {
  showBackBtn?: boolean;
}) {
  const navigate = useNavigate();
  return (
    <>
      <header className="bg-background border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 bg-white">
          <div className="max-w-full mx-auto sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex-shrink-0 flex items-center">
                {showBackBtn && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      navigate("/");
                    }}
                  >
                    <ArrowLeft />
                  </Button>
                )}
                {/* <Img
                  src={logo}
                  alt="Logo"
                  width={40}
                  height={40}
                  className="h-8 w-auto"
                /> */}
              </div>
              <div className="flex-1 flex justify-center px-2 lg:ml-6">
                <div className="max-w-xl w-full">{/* <SearchBar /> */}</div>
              </div>
              <div className="flex items-center lg:ml-6">
                {/* <ProfileIcon /> */}
                {/* <Avatar>
                  <AvatarImage
                    src="https://github.com/shadcn.png"
                    alt="@shadcn"
                  />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar> */}
                <RewardsPointsBalance />
                {/* <ProfileIcon /> */}
                {/* <BurgerMenu /> */}
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
