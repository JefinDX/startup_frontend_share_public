import { useEffect, useState } from "react";
import { Img } from "react-image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Gift, IndianRupee } from "lucide-react";
import HomePageLayout from "@/layouts/HomePageLayout";
import { HomePageFooter } from "@/layouts/homepage/Footer";
import HomePageTopBar from "@/layouts/homepage/TopBar";
import { useUserContext } from "@/context/UserContext";

export default function PointsRedeemPage() {
  const [userDetails, setUserDetails] = useState<any>(null);

  useEffect(() => {
    const fetchUserDetails = async () => {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/users/current-user/details`,
        {
          method: "GET",
          credentials: "include"
        }
      );
      const data = await res.json();
      setUserDetails(data);
    };
    fetchUserDetails();
  }, []);

  // In a real app, this would come from an API or database
  const userPoints = userDetails?.reward_points;

  return (
    <HomePageLayout>
      {/* <SharedStateProvider> */}
      <HomePageTopBar showBackBtn={true} />
      {/* <HomePageMainSection /> */}

      {userDetails && (
        <div className="container mx-auto py-8 px-4">
          <h1 className="text-3xl font-bold mb-6">Reward Points Redemption</h1>
          <RewardPointsBalanceCard userPoints={userPoints} />
          <div className="mt-8">
            <h2 className="text-2xl font-semibold mb-4">Available Vouchers</h2>
            <ApayVoucherList userPoints={userPoints} />
          </div>
        </div>
      )}
      <HomePageFooter />
      {/* </SharedStateProvider> */}
    </HomePageLayout>
  );
}

function RewardPointsBalanceCard({ userPoints }: { userPoints: number }) {
  return (
    <Card className="bg-primary/5 border-primary/20">
      <CardHeader className="flex flex-row items-center gap-4 pb-2">
        <Gift className="h-8 w-8 text-primary" />
        <div>
          <CardTitle>Your Reward Points</CardTitle>
          <CardDescription>
            Redeem points for exclusive vouchers
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline">
          <span className="text-4xl font-bold text-primary">
            {userPoints.toLocaleString()}
          </span>
          <span className="ml-2 text-muted-foreground">points available</span>
        </div>
      </CardContent>
    </Card>
  );
}

// Mock data for vouchers
const vouchers = [
  {
    id: 1,
    title: "Amazon Gift Card (online)",
    description: "Redeem for shopping / recharges / bill payments on Amazon",
    image: "https://img.icons8.com/color/144/amazon.png",
    worth: 10,
    points: 1200,
  },
  {
    id: 2,
    title: "Flipkart Digital Gift Card",
    description: "Redeem for shopping on Flipkart",
    image: "https://img.icons8.com/bubbles/200/flipkart.png",
    worth: 25,
    points: 2800,
  },
  {
    id: 3,
    title: "Amazon Gift Card (online)",
    description: "Redeem for shopping / recharges / bill payments on Amazon",
    image: "https://img.icons8.com/color/144/amazon.png",
    worth: 30,
    points: 3300,
  },
  {
    id: 4,
    title: "Amazon Gift Card (online)",
    description: "Redeem for shopping / recharges / bill payments on Amazon",
    image: "https://img.icons8.com/color/144/amazon.png",
    worth: 50,
    points: 5000,
  },
  {
    id: 5,
    title: "Flipkart Digital Gift Card",
    description: "Redeem for shopping on Flipkart",
    image: "https://img.icons8.com/bubbles/200/flipkart.png",
    worth: 50,
    points: 5000,
  },
];

function ApayVoucherList({ userPoints }: { userPoints: number }) {
  const [selectedVoucher, setSelectedVoucher] = useState<
    (typeof vouchers)[0] | null
  >(null);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [successDialogOpen, setSuccessDialogOpen] = useState(false);

  const { updateRewardPoints } = useUserContext();

  const handleRedeem = (voucher: (typeof vouchers)[0]) => {
    setSelectedVoucher(voucher);
    setConfirmDialogOpen(true);
  };

  const confirmRedemption = async (points: number, redemptionType: string) => {
    const response = await fetch(
      `${import.meta.env.VITE_BACKEND_URL}/rewards/redeem`,
      {
        method: "POST",
        credentials: "include",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
        body: JSON.stringify({
          redeem_points: points,
          redemption_type: redemptionType,
        }),
      }
    );
    const content = await response.json();
    console.log(content);

    setConfirmDialogOpen(false);
    // In a real app, you would make an API call to redeem the voucher
    // and update the user's point balance
    setSuccessDialogOpen(true);
    updateRewardPoints(-points);
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vouchers.map((voucher) => (
          <Card
            key={voucher.id}
            className="overflow-hidden flex flex-col h-full"
          >
            <div className="relative h-full w-full justify-items-center content-center">
              <Img
                src={voucher.image || "/placeholder.svg"}
                alt={voucher.title}
                // fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-semibold">{voucher.title}</h3>
                <Badge variant="outline" className="bg-primary/10 text-primary">
                  <IndianRupee />
                  <span className="text-lg">{voucher.worth}</span>
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {voucher.description}
              </p>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex items-center justify-between">
                <div className="flex items-baseline">
                  <span className="text-2xl font-bold">
                    {voucher.points.toLocaleString()}
                  </span>
                  <span className="ml-1 text-sm text-muted-foreground">
                    points
                  </span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                onClick={() => handleRedeem(voucher)}
                className="w-full"
                variant={userPoints >= voucher.points ? "default" : "outline"}
                disabled={userPoints < voucher.points}
              >
                {userPoints >= voucher.points
                  ? "Redeem Now"
                  : "Not Enough Points"}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={confirmDialogOpen} onOpenChange={setConfirmDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Redemption</DialogTitle>
            <DialogDescription>
              Are you sure you want to redeem this voucher? This action cannot
              be undone.
            </DialogDescription>
          </DialogHeader>
          {selectedVoucher && (
            <div className="flex items-start gap-4 py-4">
              <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md">
                <img
                  src={selectedVoucher.image || "/placeholder.svg"}
                  alt={selectedVoucher.title}
                  // fill
                  className="object-cover"
                />
              </div>
              <div>
                <h4 className="font-semibold">{selectedVoucher.title}</h4>
                <p className="text-sm text-muted-foreground">
                  {selectedVoucher.description}
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-amber-500" />
                  <span className="text-sm">
                    This will deduct {selectedVoucher.points.toLocaleString()}{" "}
                    points from your balance
                  </span>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setConfirmDialogOpen(false)}
            >
              Cancel
            </Button>
            {selectedVoucher && (
              <Button
                onClick={() => {
                  confirmRedemption(
                    selectedVoucher.points,
                    selectedVoucher.title
                  );
                }}
              >
                Confirm Redemption
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={successDialogOpen} onOpenChange={setSuccessDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              Voucher Redeemed Successfully
            </DialogTitle>
          </DialogHeader>
          {selectedVoucher && (
            <div className="py-4">
              <p>
                You have successfully redeemed the{" "}
                <strong>{selectedVoucher.title}</strong> voucher.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Your voucher code will be sent to your email address. Please
                allow up to 24 hours for delivery.
              </p>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setSuccessDialogOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
